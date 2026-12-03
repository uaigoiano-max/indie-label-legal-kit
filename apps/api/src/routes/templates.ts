import type { FastifyInstance } from 'fastify';
import { prisma } from '../lib/db.js';

export async function templatesRoutes(app: FastifyInstance) {
  app.get('/templates', async () => {
    const templates = await prisma.template.findMany({ where: { active: true }, orderBy: { key: 'asc' } });
    return { templates: templates.map(t => ({ ...t, schema: JSON.parse(t.schemaJson) })) };
  });
}
