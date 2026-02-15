import { randomBytes } from 'crypto';

export const generateToken = (bytes: number = 64): string => {
  return randomBytes(bytes).toString('hex');
};
