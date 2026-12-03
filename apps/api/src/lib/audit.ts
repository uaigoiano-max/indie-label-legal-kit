import { prisma } from './db.js';

export async function logEvent(input: {
  contractId: string;
  actorId?: string;
  type: string;
  payload: unknown;
  ip?: string;
  userAgent?: string;
}) {
  return prisma.contractEvent.create({
    data: {
      contractId: input.contractId,
      actorId: input.actorId,
      type: input.type,
      payloadJson: JSON.stringify(input.payload ?? {}),
      ip: input.ip,
      userAgent: input.userAgent,
    },
  });
}
