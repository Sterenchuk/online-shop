// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RefreshJwtStrategy } from './strategies/refresh-jwt.strategy';
import { UserModule } from '../user/user.module';
import { RefreshTokenService } from './refresh-token/refresh-token.service';
import { RefreshTokenRepository } from './refresh-token/refresh-token.repository';
import { DatabaseModule } from 'src/database/database.module';
import { MailModule } from 'src/mail/mail.module';
import { ActionTokenRepository } from './action-token/action-token.repository';
import { ActionTokenService } from './action-token/action-token.service';

@Module({
  imports: [
    MailModule,
    DatabaseModule,
    ConfigModule,
    PassportModule,
    JwtModule.register({}), // Config in strategies
    UserModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    RefreshJwtStrategy,
    RefreshTokenService,
    RefreshTokenRepository,
    ActionTokenRepository,
    ActionTokenService,
  ],
  exports: [AuthService],
})
export class AuthModule {}
