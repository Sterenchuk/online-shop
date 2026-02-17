import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PaymentMethodRepository {
  constructor(private readonly db: DatabaseService) {}

  findByUserId(userId: string) {
    return this.db.paymentMethod.findMany({
      where: { userId },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    });
  }

  findById(id: string) {
    return this.db.paymentMethod.findUnique({
      where: { id },
    });
  }

  create(userId: string, data: Omit<Prisma.PaymentMethodCreateInput, 'user'>) {
    return this.db.paymentMethod.create({
      data: {
        ...data,
        user: { connect: { id: userId } },
      },
    });
  }

  update(id: string, data: Prisma.PaymentMethodUpdateInput) {
    return this.db.paymentMethod.update({
      where: { id },
      data,
    });
  }

  async unsetAllDefaults(userId: string) {
    await this.db.paymentMethod.updateMany({
      where: { userId },
      data: { isDefault: false },
    });
  }

  delete(id: string) {
    return this.db.paymentMethod.delete({
      where: { id },
    });
  }
}
