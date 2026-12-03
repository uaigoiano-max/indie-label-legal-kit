import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../lib/db.js';
import { hashPassword, verifyPassword, type JwtUser } from '../lib/auth.js';
import { requireAuth } from '../middleware/auth.js';

export async function authRoutes(app: FastifyInstance) {
  app.post('/auth/register', async (req, reply) => {
    const body = z.object({
      orgName: z.string().min(2),
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(8),
    }).parse(req.body);

    const exists = await prisma.user.findUnique({ where: { email: body.email } });
    if (exists) return reply.code(409).send({ error: 'email_already_exists' });

    const org = await prisma.organization.create({ data: { name: body.orgName } });
    const user = await prisma.user.create({
      data: {
        orgId: org.id,
        name: body.name,
        email: body.email.toLowerCase(),
        passwordHash: await hashPassword(body.password),
        role: 'ADMIN',
      },
    });
    const token = app.jwt.sign({ sub: user.id, orgId: org.id, role: user.role, email: user.email, name: user.name } satisfies JwtUser);
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role, orgId: org.id } };
  });

  app.post('/auth/login', async (req, reply) => {
    const body = z.object({ email: z.string().email(), password: z.string().min(1) }).parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: body.email.toLowerCase() } });
    if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
      return reply.code(401).send({ error: 'invalid_credentials' });
    }
    const token = app.jwt.sign({ sub: user.id, orgId: user.orgId, role: user.role, email: user.email, name: user.name } satisfies JwtUser);
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role, orgId: user.orgId } };
  });

  app.get('/auth/me', { preHandler: requireAuth }, async (req) => {
    const u = req.user as JwtUser;
    const user = await prisma.user.findUnique({ where: { id: u.sub }, select: { id: true, name: true, email: true, role: true, orgId: true } });
    return { user };
  });
}
