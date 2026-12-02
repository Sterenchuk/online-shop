import { UnauthorizedException } from '@nestjs/common';
import { AuthController } from './auth.controller';

describe('AuthController', () => {
  let controller: AuthController;
  let auth: any;
  let config: any;
  let response: any;

  beforeEach(() => {
    auth = {
      register: jest.fn().mockResolvedValue({ message: 'registered' }),
      login: jest.fn().mockResolvedValue({ accessToken: 'access', refreshToken: 'refresh' }),
      refreshTokens: jest.fn().mockResolvedValue({ accessToken: 'new-access', refreshToken: 'new-refresh' }),
      verifyEmail: jest.fn().mockResolvedValue({ accessToken: 'verified-access', refreshToken: 'verified-refresh' }),
      forgotPassword: jest.fn().mockResolvedValue({ success: true }),
      resetPassword: jest.fn().mockResolvedValue({ success: true }),
    };
    config = { get: jest.fn().mockReturnValue('development') };
    response = { cookie: jest.fn(), clearCookie: jest.fn() };
    controller = new AuthController(auth, config);
  });

  it('registers and logs in while setting auth cookies', async () => {
    await expect(controller.register({ email: 'u@example.com' } as any)).resolves.toEqual({ message: 'registered' });
    expect(auth.register).toHaveBeenCalled();
    await expect(controller.login({ email: 'u@example.com' } as any, response)).resolves.toEqual({ success: true });
    expect(response.cookie).toHaveBeenCalledTimes(2);
    expect(response.cookie).toHaveBeenCalledWith('access_token', 'access', expect.objectContaining({ httpOnly: true, secure: false }));
  });

  it('refreshes tokens and rejects a missing refresh cookie', async () => {
    const req = { cookies: { refresh_token: 'old' } } as any;
    await expect(controller.refresh(req, response)).resolves.toEqual({ success: true, message: 'Tokens refreshed' });
    expect(auth.refreshTokens).toHaveBeenCalledWith('old');
    await expect(controller.refresh({ cookies: {} } as any, response)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('verifies email, handles password recovery, and resets passwords', async () => {
    await expect(controller.verifyEmail('token', response)).resolves.toEqual({ status: 'success' });
    expect(auth.verifyEmail).toHaveBeenCalledWith('token');
    await controller.forgotPassword('u@example.com');
    expect(auth.forgotPassword).toHaveBeenCalledWith('u@example.com');
    await controller.resetPasssword('reset-token', 'new-password');
    expect(auth.resetPassword).toHaveBeenCalledWith('new-password', 'reset-token');
  });

  it('clears auth cookies on logout and returns the current profile', async () => {
    await expect(controller.logout(response)).resolves.toMatchObject({ success: true });
    expect(response.clearCookie.mock.calls).toEqual([['access_token'], ['refresh_token']]);
    await expect(controller.getProfile({ id: 'u1' })).resolves.toEqual({ success: true, user: { id: 'u1' } });
  });
});
