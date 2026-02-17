import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { SELECT_USER_FUILDS } from './dto/select-feilds.dto';
@Injectable()
export class UserRepository {
  constructor(private readonly db: DatabaseService) {}

  getAll() {
    return this.db.user.findMany({
      select: SELECT_USER_FUILDS,
    });
  }

  findById(id: string) {
    return this.db.user.findUnique({ where: { id }, select: SELECT_USER_FUILDS });
  }
  getByIdWithPassword(id: string) {
    return this.db.user.findUnique({ where: { id } });
  }

  getByEmail(email: string) {
    return this.db.user.findUnique({ where: { email } });
  }

  create(data: Prisma.UserCreateInput) {
    return this.db.user.create({ data, select: SELECT_USER_FUILDS });
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return this.db.user.update({ where: { id }, data, select: SELECT_USER_FUILDS });
  }

  delete(id: string) {
    return this.db.user.delete({ where: { id }, select: SELECT_USER_FUILDS });
  }

  markEmailVerified(id) {
    return this.db.user.update({
      where: { id },
      data: {
        isEmailVerified: true,
      },
    });
  }
}
