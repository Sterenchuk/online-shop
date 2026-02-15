export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role?: 'USER' | 'ADMIN';
  createdAt: Date;
  updatedAt: Date;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

export type SafeUser = Omit<User, 'password'>;
