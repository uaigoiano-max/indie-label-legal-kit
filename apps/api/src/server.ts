import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { authRoutes } from './routes/auth.js';
import { templatesRoutes } from './routes/templates.js';
import { contractsRoutes } from './routes/contracts.js';
import { seedTemplates } from './lib/seed.js';
import { prisma } from './lib/db.js';

const app = Fastify({ logger: true });

const corsOrigin = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
await app.register(cors, { origin: corsOrigin.length ? corsOrigin : true, credentials: true });
await app.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret-change-me' });

app.get('/health', async () => ({ ok: true }));

await authRoutes(app);
await templatesRoutes(app);
await contractsRoutes(app);

app.setErrorHandler((err, _req, reply) => {
  app.log.error(err);
  const status = (err as any).statusCode || 400;
  reply.code(status >= 400 && status < 600 ? status : 500).send({ error: err.message || 'internal_error' });
});

const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || '0.0.0.0';

await seedTemplates();
await app.listen({ port, host });

const close = async () => { await app.close(); await prisma.$disconnect(); process.exit(0); };
process.on('SIGINT', close);
process.on('SIGTERM', close);
