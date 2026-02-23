import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ShippingAddressRepository {
  constructor(private readonly db: DatabaseService) {}

  findByUserId(userId: string) {
    return this.db.shippingAddress.findMany({
      where: { userId },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    });
  }

  findById(id: string) {
    return this.db.shippingAddress.findUnique({
      where: { id },
    });
  }

  create(userId: string, data: Omit<Prisma.ShippingAddressCreateInput, 'user'>) {
    return this.db.shippingAddress.create({
      data: {
        ...data,
        user: { connect: { id: userId } },
      },
    });
  }

  update(id: string, data: Prisma.ShippingAddressUpdateInput) {
    return this.db.shippingAddress.update({
      where: { id },
      data,
    });
  }

  async unsetAllDefaults(userId: string) {
    await this.db.shippingAddress.updateMany({
      where: { userId },
      data: { isDefault: false },
    });
  }

  delete(id: string) {
    return this.db.shippingAddress.delete({
      where: { id },
    });
  }
}
