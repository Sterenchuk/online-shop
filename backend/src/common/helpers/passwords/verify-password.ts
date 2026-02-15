import * as argon2 from 'argon2';

export function verifyPassword(pass: string, hash: string): Promise<boolean> {
  return argon2.verify(hash, pass);
}
