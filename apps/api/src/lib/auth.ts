import bcrypt from 'bcryptjs';
import type { Role } from '@prisma/client';

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export type JwtUser = { sub: string; orgId: string; role: Role; email: string; name: string };

export function canWrite(role: Role) {
  return role === 'ADMIN' || role === 'LEGAL' || role === 'ARTIST';
}

export function canReview(role: Role) {
  return role === 'ADMIN' || role === 'LEGAL';
}

export function isAdmin(role: Role) {
  return role === 'ADMIN';
}
