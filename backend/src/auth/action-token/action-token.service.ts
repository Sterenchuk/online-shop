import { BadRequestException, Injectable } from '@nestjs/common';
import { ActionTokenRepository } from './action-token.repository';
import { generateToken } from 'src/common/helpers/tokens/generate-token';
import { hashToken } from 'src/common/helpers/tokens/hash-token';
import { TokenType } from '@prisma/client';

@Injectable()
export class ActionTokenService {
  constructor(private repo: ActionTokenRepository) {}

  async createForUser(userId: string, type: TokenType) {
    const rawToken = await generateToken(32);
    const tokenHash = await hashToken(rawToken);
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

    await this.repo.deleteByUserId(userId);

    await this.repo.create(userId, {
      tokenHash,
      expiresAt,
      type,
    });

    return { rawToken, expiresAt };
  }

  async consumeToken(rawToken: string) {
    const tokenHash = hashToken(rawToken);

    const token = await this.repo.findByHash(tokenHash);
    if (!token) {
      throw new BadRequestException('Invalid or expired token');
    }

    if (token.expiresAt < new Date()) {
      throw new BadRequestException('Token expired');
    }

    await this.repo.deleteById(token.id);

    return token;
  }
}
