// import { Test, TestingModule } from '@nestjs/testing';
// import { AuthController } from './auth.controller';
// import { AuthService } from './auth.service';

// describe('AuthController (Unit Test, All Flows)', () => {
//   let controller: AuthController;
//   let authService: AuthService;

//   // Store token to simulate verify email
//   let generatedToken: string;

//   const mockAuthService = {
//     register: jest.fn(async (dto) => {
//       generatedToken = 'mocked-email-token';
//       return { message: 'Registration successful. Check your email to verify account.' };
//     }),
//     verifyEmail: jest.fn(async (token: string) => {
//       if (token !== generatedToken) throw new Error('Invalid token');
//       return { success: true };
//     }),
//     login: jest.fn().mockResolvedValue({ accessToken: 'access', refreshToken: 'refresh' }),
//     refreshTokens: jest
//       .fn()
//       .mockResolvedValue({ accessToken: 'newAccess', refreshToken: 'newRefresh' }),
//     forgotPassword: jest.fn().mockResolvedValue({ success: true, message: 'Reset link sent' }),
//     resetPassword: jest
//       .fn()
//       .mockResolvedValue({ success: true, message: 'Password reset is successful' }),
//   };

//   beforeEach(async () => {
//     const module: TestingModule = await Test.createTestingModule({
//       controllers: [AuthController],
//       providers: [{ provide: AuthService, useValue: mockAuthService }],
//     }).compile();

//     controller = module.get<AuthController>(AuthController);
//     authService = module.get<AuthService>(AuthService);
//   });

//   it('should be defined', () => {
//     expect(controller).toBeDefined();
//   });

//   it('should register user and return message', async () => {
//     const registerRes = await controller.register({
//       email: 'test@test.com',
//       password: '123456',
//       name: 'Test User',
//       role: 'USER',
//     });

//     expect(registerRes.message).toContain('Registration successful');
//     expect(mockAuthService.register).toHaveBeenCalled();
//   });

//   it('should verify email with token', async () => {
//     const verifyRes = await controller.verifyEmail(generatedToken);

//     expect(verifyRes.success).toBe(true);
//     expect(mockAuthService.verifyEmail).toHaveBeenCalledWith(generatedToken);
//   });

//   it('should login user and return tokens', async () => {
//     const result = await controller.login(
//       { email: 'test@test.com', password: '123456' },
//       {} as any,
//     );

//     expect(result.success).toBe(true);
//     expect(result).toHaveProperty('success', true);
//     expect(mockAuthService.login).toHaveBeenCalled();
//   });

//   it('should refresh tokens', async () => {
//     const req = { cookies: { refresh_token: 'token' } } as any;
//     const res = { cookie: jest.fn() } as any;

//     const result = await controller.refresh(req, res);
//     expect(result.success).toBe(true);
//     expect(mockAuthService.refreshTokens).toHaveBeenCalledWith('token');
//   });

//   it('should send forgot password email', async () => {
//     const result = await controller.forgotPassword('test@test.com');
//     expect(result.success).toBe(true);
//     expect(mockAuthService.forgotPassword).toHaveBeenCalledWith('test@test.com');
//   });

//   it('should reset password using token', async () => {
//     const result = await controller.resetPasssword('token123', 'newPassword');
//     expect(result.success).toBe(true);
//     expect(mockAuthService.resetPassword).toHaveBeenCalledWith('newPassword', 'token123');
//   });
// });
