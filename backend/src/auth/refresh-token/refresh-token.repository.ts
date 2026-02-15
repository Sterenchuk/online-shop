import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class RefreshTokenRepository {
  constructor(private db: DatabaseService) {}

  upsertByUserId(userId: string, tokenHash: string, expiresAt: Date) {
    return this.db.refreshToken.upsert({
      where: { userId },
      update: {
        tokenHash,
        expiresAt,
      },
      create: {
        tokenHash,
        expiresAt,
        user: {
          connect: { id: userId },
        },
      },
    });
  }

  findByUserId(userId: string) {
    return this.db.refreshToken.findUnique({
      where: { userId },
    });
  }

  findByHash(tokenHash: string) {
    return this.db.refreshToken.findUnique({
      where: { tokenHash },
    });
  }

  deleteByUserId(userId: string) {
    return this.db.refreshToken.delete({
      where: { userId },
    });
  }
}
