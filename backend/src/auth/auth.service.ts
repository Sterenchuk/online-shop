import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from 'src/user/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { verifyPassword } from 'src/common/helpers/passwords/verify-password';
import { InvalidCredentialsException } from '../common/exceptions/auth.exceptions';
import { StringValue } from 'ms';
import { Role, TokenType } from '@prisma/client';
import { RefreshTokenService } from './refresh-token/refresh-token.service';
import { hashToken } from 'src/common/helpers/tokens/hash-token';
import ms from 'ms';
import { generateToken } from 'src/common/helpers/tokens/generate-token';
import { MailService } from 'src/mail/mail.service';
import { ActionTokenService } from './action-token/action-token.service';
import type { Response } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private refreshTokenService: RefreshTokenService,
    private mailServise: MailService,
    private actionTokenService: ActionTokenService,
  ) {}

  async register(registerDto: RegisterDto) {
    const user = await this.userService.createUser(registerDto);

    const { rawToken } = await this.actionTokenService.createForUser(
      user.id,
      TokenType.EMAIL_VERIFY,
    );
    const frontendUrl = this.configService.get<string>('CLIENT_URL');

    const link = `${frontendUrl}/verify-email?token=${rawToken}`;
    await this.mailServise.sendVarificationEmail(user.email, link);
    return { message: 'Registration successful. Check your email to verify account.' };
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.getUserByEmail(loginDto.email);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (!user.isEmailVerified) {
      throw new ForbiddenException('Email is not verified');
    }

    const isPasswordValid = await verifyPassword(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    const accessToken = await this.generateAccessToken(user.id, user.email, user.role);
    const { refreshToken, expiresAt } = await this.generateRefreshToken();

    await this.refreshTokenService.rotate(user.id, hashToken(refreshToken), expiresAt);

    return { accessToken, refreshToken };
  }

  async refreshTokens(refreshToken: string) {
    const tokenHash = hashToken(refreshToken);

    const stored = await this.refreshTokenService.getByToken(tokenHash);
    const user = await this.userService.getUserById(stored.userId);

    if (!user) throw new UnauthorizedException();

    const newAccessToken = await this.generateAccessToken(user.id, user.email, user.role);

    const newRefreshToken = generateToken();
    const hashedRefreshedToken = hashToken(newRefreshToken);

    const newExpiresAt = this.getRefreshTokenExpiryDate();

    await this.refreshTokenService.rotate(user.id, hashedRefreshedToken, newExpiresAt);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async forgotPassword(email: string) {
    const user = await this.userService.getUserByEmail(email);

    if (!user) {
      return { message: 'If an account exists with this email, a reset link has been sent' };
    }

    const { rawToken } = await this.actionTokenService.createForUser(
      user.id,
      TokenType.PASSWORD_RESET,
    );
    const frontendUrl = this.configService.get<string>('CLIENT_URL');
    const link = `${frontendUrl}/auth/reset-password?token=${rawToken}`;

    await this.mailServise.sendPasswordResetEmail(email, link);

    return {
      success: true,
      message: 'If an account exists with this email, a reset link has been sent',
    };
  }

  async resetPassword(pass: string, rawToken: string) {
    const token = await this.actionTokenService.consumeToken(rawToken);
    await this.userService.updateUser(token.userId, { password: pass });

    return { success: true, massage: 'Password reset is successful' };
  }

  async verifyEmail(rawToken: string) {
    const token = await this.actionTokenService.consumeToken(rawToken);

    await this.userService.markEmailVerified(token.userId);

    const user = await this.userService.getUserById(token.userId);

    const accessToken = await this.generateAccessToken(user.id, user.email, user.role);
    const { refreshToken, expiresAt } = await this.generateRefreshToken();

    await this.refreshTokenService.rotate(user.id, hashToken(refreshToken), expiresAt);

    return {
      accessToken,
      refreshToken,
    };
  }

  private async generateAccessToken(userId: string, email: string, role: Role) {
    const payload: JwtPayload = {
      sub: userId,
      email,
      role,
    };

    const accessSecret = this.configService.get<string>('JWT_ACCESS_SECRET');
    const accessExp = this.configService.get<string>('JWT_ACCESS_EXPIRATION');

    if (!accessSecret || !accessExp) {
      throw new Error('JWT access config missing');
    }

    return this.jwtService.signAsync(payload, {
      secret: accessSecret as StringValue,
      expiresIn: accessExp as StringValue,
    });
  }

  private async generateRefreshToken() {
    const refreshToken = generateToken();
    const expiresAt = this.getRefreshTokenExpiryDate();
    return { refreshToken, expiresAt };
  }

  private getRefreshTokenExpiryDate(): Date {
    const refreshExp = this.configService.get<string>('JWT_REFRESH_EXPIRATION');
    if (!refreshExp) {
      throw new Error('JWT refresh expiration missing');
    }

    const msValue = ms(refreshExp as StringValue);
    if (!msValue) {
      throw new Error('Invalid JWT_REFRESH_EXPIRATION format');
    }

    return new Date(Date.now() + msValue);
  }
}
