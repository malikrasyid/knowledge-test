import { randomUUID } from 'crypto';

export function generateTransactionCode() {
  return `T-${randomUUID()
    .slice(0, 8)
    .toUpperCase()}`;
}