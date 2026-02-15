import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';
import { connect } from 'http2';
@Injectable()
export class ActionTokenRepository {
  constructor(private db: DatabaseService) {}
  create(userId: string, data: Omit<Prisma.ActionTokenCreateInput, 'user'>) {
    return this.db.actionToken.create({
      data: {
        user: { connect: { id: userId } }, // <-- connect by userId
        ...data,
      },
    });
  }

  findByHash(tokenHash: string) {
    return this.db.actionToken.findUnique({
      where: { tokenHash },
    });
  }

  deleteById(id: string) {
    return this.db.actionToken.delete({
      where: { id },
    });
  }

  deleteByUserId(userId: string) {
    return this.db.actionToken.deleteMany({
      where: { userId },
    });
  }
}
