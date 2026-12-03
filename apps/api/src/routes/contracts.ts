import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';
import { logEvent } from '../lib/audit.js';
import { canWrite, canReview, type JwtUser } from '../lib/auth.js';

export async function contractsRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  app.get('/contracts', async (req) => {
    const u = req.user as JwtUser;
    const contracts = await prisma.contract.findMany({
      where: { orgId: u.orgId },
      orderBy: { updatedAt: 'desc' },
      include: { template: { select: { key: true, name: true } }, _count: { select: { versions: true, events: true } } },
    });
    return { contracts };
  });

  app.post('/contracts', async (req, reply) => {
    const u = req.user as JwtUser;
    if (!canWrite(u.role)) return reply.code(403).send({ error: 'forbidden' });
    const body = z.object({
      templateId: z.string(),
      title: z.string().min(2),
      jurisdiction: z.string().min(2),
      input: z.record(z.any()),
      renderedMd: z.string().min(1),
    }).parse(req.body);

    const template = await prisma.template.findUnique({ where: { id: body.templateId } });
    if (!template) return reply.code(404).send({ error: 'template_not_found' });

    const contract = await prisma.contract.create({
      data: {
        orgId: u.orgId, templateId: body.templateId, title: body.title,
        jurisdiction: body.jurisdiction, createdById: u.sub, status: 'DRAFT',
        versions: { create: { version: 1, inputJson: JSON.stringify(body.input), renderedMd: body.renderedMd, createdById: u.sub } },
      },
      include: { versions: true },
    });
    await logEvent({ contractId: contract.id, actorId: u.sub, type: 'contract.created', payload: { title: contract.title }, ip: req.ip, userAgent: req.headers['user-agent'] });
    return { contract };
  });

  app.get('/contracts/:id', async (req, reply) => {
    const u = req.user as JwtUser;
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const contract = await prisma.contract.findFirst({
      where: { id, orgId: u.orgId },
      include: { template: true, versions: { orderBy: { version: 'desc' } }, approvals: { orderBy: { createdAt: 'desc' } }, envelopes: { orderBy: { createdAt: 'desc' } } },
    });
    if (!contract) return reply.code(404).send({ error: 'not_found' });
    return { contract };
  });

  app.post('/contracts/:id/versions', async (req, reply) => {
    const u = req.user as JwtUser;
    if (!canWrite(u.role)) return reply.code(403).send({ error: 'forbidden' });
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const body = z.object({ input: z.record(z.any()), renderedMd: z.string().min(1) }).parse(req.body);
    const contract = await prisma.contract.findFirst({ where: { id, orgId: u.orgId }, include: { versions: { orderBy: { version: 'desc' }, take: 1 } } });
    if (!contract) return reply.code(404).send({ error: 'not_found' });
    const nextVersion = (contract.versions[0]?.version ?? 0) + 1;
    const version = await prisma.contractVersion.create({
      data: { contractId: id, version: nextVersion, inputJson: JSON.stringify(body.input), renderedMd: body.renderedMd, createdById: u.sub },
    });
    await prisma.contract.update({ where: { id }, data: { status: 'DRAFT' } });
    await logEvent({ contractId: id, actorId: u.sub, type: 'contract.version_created', payload: { version: nextVersion }, ip: req.ip, userAgent: req.headers['user-agent'] });
    return { version };
  });

  app.post('/contracts/:id/review', async (req, reply) => {
    const u = req.user as JwtUser;
    if (!canReview(u.role)) return reply.code(403).send({ error: 'forbidden' });
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const body = z.object({ status: z.enum(['REVIEW','APPROVED','DRAFT']), comment: z.string().optional() }).parse(req.body);
    const contract = await prisma.contract.findFirst({ where: { id, orgId: u.orgId } });
    if (!contract) return reply.code(404).send({ error: 'not_found' });
    await prisma.contract.update({ where: { id }, data: { status: body.status } });
    await prisma.approval.create({ data: { contractId: id, reviewerId: u.sub, status: body.status, comment: body.comment } });
    await logEvent({ contractId: id, actorId: u.sub, type: 'contract.review', payload: body, ip: req.ip, userAgent: req.headers['user-agent'] });
    return { ok: true };
  });

  app.post('/contracts/:id/signature/send', async (req, reply) => {
    const u = req.user as JwtUser;
    if (!canReview(u.role)) return reply.code(403).send({ error: 'forbidden' });
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const body = z.object({ provider: z.string().default('stub'), signerEmail: z.string().email(), signerName: z.string().min(2) }).parse(req.body);
    const contract = await prisma.contract.findFirst({ where: { id, orgId: u.orgId } });
    if (!contract) return reply.code(404).send({ error: 'not_found' });
    // Stub: real integration replaces this block with provider SDK call
    const env = await prisma.signatureEnvelope.create({ data: { contractId: id, provider: body.provider, status: 'SENT_STUB', providerEnvelopeId: `stub_${Date.now()}`, sentAt: new Date() } });
    await prisma.contract.update({ where: { id }, data: { status: 'SENT_FOR_SIGNATURE' } });
    await logEvent({ contractId: id, actorId: u.sub, type: 'signature.sent_stub', payload: { envelopeId: env.id, signerEmail: body.signerEmail, signerName: body.signerName, provider: body.provider }, ip: req.ip, userAgent: req.headers['user-agent'] });
    return { envelope: env, warning: 'Signature provider is stubbed. Configure DocuSign/Clicksign adapter for production.' };
  });

  app.post('/webhooks/signature', async (req) => {
    // Stub webhook receiver: validate provider signature/secret in production
    const payload = req.body as any;
    await prisma.contractEvent.create({ data: { contractId: payload?.contractId ?? 'unknown', type: 'signature.webhook_received', payloadJson: JSON.stringify(payload ?? {}), ip: req.ip, userAgent: req.headers['user-agent'] } }).catch(() => null);
    return { ok: true };
  });

  app.get('/contracts/:id/events', async (req, reply) => {
    const u = req.user as JwtUser;
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const contract = await prisma.contract.findFirst({ where: { id, orgId: u.orgId } });
    if (!contract) return reply.code(404).send({ error: 'not_found' });
    const events = await prisma.contractEvent.findMany({ where: { contractId: id }, orderBy: { createdAt: 'desc' } });
    return { events: events.map(e => ({ ...e, payload: JSON.parse(e.payloadJson) })) };
  });
}
