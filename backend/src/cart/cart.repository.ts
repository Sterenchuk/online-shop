import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';
import { connect } from 'http2';
import { AddItemInput } from './types/add-item.type';

@Injectable()
export class CartRepository {
  constructor(private readonly db: DatabaseService) {}

  create(userId: string) {
    return this.db.cart.create({
      data: { user: { connect: { id: userId } } },
      include: { items: true },
    });
  }

  update(cartId: string, data: Prisma.CartUpdateInput) {
    return this.db.cart.update({
      where: { id: cartId },
      data,
    });
  }

  getByUserId(userId: string) {
    return this.db.cart.findFirst({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
  }

  getById(cartId: string) {
    return this.db.cart.findUnique({
      where: { id: cartId },
      include: { items: { include: { product: true } } },
    });
  }

  getAllItems(cartId: string) {
    return this.db.cartItem.findMany({
      where: { cartId },
      include: { product: true },
    });
  }

  getItemById(itemId: string) {
    return this.db.cartItem.findUnique({ where: { id: itemId } });
  }

  findItems(cartId: string, filters: { name?: string }) {
    const where: Prisma.CartItemWhereInput = {
      cartId,
      ...(filters.name && {
        product: { name: { contains: filters.name, mode: 'insensitive' } },
      }),
    };

    return this.db.cartItem.findMany({
      where,
      include: { product: true },
    });
  }

  addItem(data: AddItemInput) {
    return this.db.cartItem.create({
      data,
    });
  }

  updateItem(cartItemId: string, data: Prisma.CartItemUpdateInput) {
    return this.db.cartItem.update({
      where: { id: cartItemId },
      data,
    });
  }

  removeItem(cartItemId: string) {
    return this.db.cartItem.delete({ where: { id: cartItemId } });
  }

  delete(cartId: string) {
    return this.db.cart.delete({ where: { id: cartId } });
  }
}
