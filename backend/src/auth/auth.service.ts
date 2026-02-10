import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { hashPassword } from 'src/common/helpers/hash-password';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from 'src/user/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { verifyPassword } from 'src/common/helpers/verify-password';
import { InvalidCredentialsException } from '../common/exceptions/auth.exceptions';
import { StringValue } from 'ms';
import { Role } from '@prisma/client';
import { createHash, randomBytes } from 'crypto';
import { RefreshTokenService } from './refresh-token.service';
import ms from 'ms';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private refreshTokenService: RefreshTokenService,
  ) {}

  async register(registerDto: RegisterDto) {
    const user = await this.userService.createUser(registerDto);

    return user;
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.getUserByEmail(loginDto.email);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    const isPasswordValid = await verifyPassword(loginDto.password, user.password);
    console.log(isPasswordValid);
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    const accessToken = await this.generateAccessToken(user.id, user.email, user.role);
    const refreshToken = await this.generateRefreshToken();
    const hashedRefreshedToken = await this.hashToken(refreshToken);
    const expiresAt = this.getRefreshTokenExpiryDate();

    await this.refreshTokenService.rotate(user.id, hashedRefreshedToken, expiresAt);
    return { accessToken, refreshToken };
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

  async refreshTokens(refreshToken: string) {
    const tokenHash = this.hashToken(refreshToken);

    const stored = await this.refreshTokenService.getByToken(tokenHash);
    const user = await this.userService.getUserById(stored.userId);

    if (!user) throw new UnauthorizedException();

    const newAccessToken = await this.generateAccessToken(user.id, user.email, user.role);

    const newRefreshToken = this.generateRefreshToken();
    const hashedRefreshedToken = this.hashToken(newRefreshToken);

    const newExpiresAt = this.getRefreshTokenExpiryDate();

    await this.refreshTokenService.rotate(user.id, hashedRefreshedToken, newExpiresAt);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  private generateRefreshToken() {
    return randomBytes(64).toString('hex');
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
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
