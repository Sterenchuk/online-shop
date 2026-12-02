import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { Role, TokenType } from '@prisma/client';
import { AuthService } from './auth.service';
import { hashPassword } from '../common/helpers/passwords/hash-password';
import { InvalidCredentialsException } from '../common/exceptions/auth.exceptions';

describe('AuthService', () => {
  let service: AuthService;
  let users: any;
  let jwt: any;
  let config: any;
  let refresh: any;
  let mail: any;
  let action: any;
  beforeEach(() => {
    users = { createUser: jest.fn(), getUserByEmail: jest.fn(), getUserById: jest.fn(), updateUser: jest.fn(), markEmailVerified: jest.fn() };
    jwt = { signAsync: jest.fn().mockResolvedValue('signed-access') };
    config = { get: jest.fn((key: string) => ({ CLIENT_URL: 'http://shop.test', JWT_ACCESS_SECRET: 'access-secret', JWT_ACCESS_EXPIRATION: '15m', JWT_REFRESH_EXPIRATION: '7d' })[key]) };
    refresh = { rotate: jest.fn(), getByToken: jest.fn() };
    mail = { sendVarificationEmail: jest.fn(), sendPasswordResetEmail: jest.fn() };
    action = { createForUser: jest.fn().mockResolvedValue({ rawToken: 'raw' }), consumeToken: jest.fn() };
    service = new AuthService(users, jwt, config, refresh, mail, action);
  });

  it('registers users with a one-time verification link', async () => {
    users.createUser.mockResolvedValue({ id: 'u1', email: 'u@example.com' });
    await expect(service.register({ email: 'u@example.com' } as any)).resolves.toMatchObject({ message: expect.stringContaining('Registration successful') });
    expect(action.createForUser).toHaveBeenCalledWith('u1', TokenType.EMAIL_VERIFY);
    expect(mail.sendVarificationEmail).toHaveBeenCalledWith('u@example.com', 'http://shop.test/verify-email?token=raw');
  });

  it('authenticates only verified users with correct credentials and rotates refresh tokens', async () => {
    users.getUserByEmail.mockResolvedValue(null);
    await expect(service.login({ email: 'none', password: 'x' } as any)).rejects.toBeInstanceOf(InvalidCredentialsException);
    users.getUserByEmail.mockResolvedValue({ id: 'u1', email: 'u@example.com', role: Role.USER, isEmailVerified: false });
    await expect(service.login({ email: 'u@example.com', password: 'password' } as any)).rejects.toBeInstanceOf(ForbiddenException);
    const password = await hashPassword('password-123');
    users.getUserByEmail.mockResolvedValue({ id: 'u1', email: 'u@example.com', role: Role.USER, isEmailVerified: true, password });
    await expect(service.login({ email: 'u@example.com', password: 'wrong-password' } as any)).rejects.toBeInstanceOf(InvalidCredentialsException);
    await expect(service.login({ email: 'u@example.com', password: 'password-123' } as any)).resolves.toEqual({ accessToken: 'signed-access', refreshToken: expect.any(String) });
    expect(refresh.rotate).toHaveBeenCalledWith('u1', expect.any(String), expect.any(Date));
    expect(jwt.signAsync).toHaveBeenCalledWith({ sub: 'u1', email: 'u@example.com', role: Role.USER }, expect.objectContaining({ secret: 'access-secret', expiresIn: '15m' }));
  });

  it('refreshes valid tokens and rejects a missing user', async () => {
    refresh.getByToken.mockResolvedValue({ userId: 'u1' });
    users.getUserById.mockResolvedValue({ id: 'u1', email: 'u@example.com', role: Role.USER });
    await expect(service.refreshTokens('old-token')).resolves.toEqual({ accessToken: 'signed-access', refreshToken: expect.any(String) });
    expect(refresh.rotate).toHaveBeenCalledWith('u1', expect.any(String), expect.any(Date));
    users.getUserById.mockResolvedValue(null);
    await expect(service.refreshTokens('old-token')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('sends a non-enumerating reset response and sends email for a known user', async () => {
    users.getUserByEmail.mockResolvedValue(null);
    await expect(service.forgotPassword('none@example.com')).resolves.toMatchObject({ message: expect.stringContaining('If an account exists') });
    expect(mail.sendPasswordResetEmail).not.toHaveBeenCalled();
    users.getUserByEmail.mockResolvedValue({ id: 'u1' });
    await service.forgotPassword('u@example.com');
    expect(action.createForUser).toHaveBeenCalledWith('u1', TokenType.PASSWORD_RESET);
    expect(mail.sendPasswordResetEmail).toHaveBeenCalledWith('u@example.com', 'http://shop.test/auth/reset-password?token=raw');
  });

  it('resets password and verifies email before issuing tokens', async () => {
    action.consumeToken.mockResolvedValue({ userId: 'u1' });
    await service.resetPassword('new-password', 'reset-token');
    expect(users.updateUser).toHaveBeenCalledWith('u1', { password: 'new-password' });
    users.getUserById.mockResolvedValue({ id: 'u1', email: 'u@example.com', role: Role.USER });
    await expect(service.verifyEmail('verify-token')).resolves.toEqual({ accessToken: 'signed-access', refreshToken: expect.any(String) });
    expect(users.markEmailVerified).toHaveBeenCalledWith('u1');
  });

  it('rejects incomplete or invalid token configuration', async () => {
    config.get.mockImplementation((key: string) => key === 'JWT_REFRESH_EXPIRATION' ? 'nonsense' : undefined);
    users.getUserByEmail.mockResolvedValue({ id: 'u1', email: 'u@example.com', role: Role.USER, isEmailVerified: true, password: await hashPassword('password-123') });
    await expect(service.login({ email: 'u@example.com', password: 'password-123' } as any)).rejects.toThrow('JWT access config missing');
  });
});
