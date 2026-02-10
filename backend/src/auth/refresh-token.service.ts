import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RefreshTokenRepository } from './refresh-token.repository';

@Injectable()
export class RefreshTokenService {
  constructor(private repo: RefreshTokenRepository) {}

  async getByUserId(userId: string) {
    return this.repo.findByUserId(userId);
  }

  async rotate(userId: string, tokenHash: string, expiresAt: Date) {
    return this.repo.upsertByUserId(userId, tokenHash, expiresAt);
  }

  async getByToken(rawTokenHash: string) {
    const token = await this.repo.findByHash(rawTokenHash);

    if (!token) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return token;
  }

  async revoke(userId: string) {
    return this.repo.deleteByUserId(userId);
  }
}
