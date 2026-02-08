import * as argon2 from 'argon2';

export function hashPassword(pass: string): Promise<string> {
  return argon2.hash(pass);
}
