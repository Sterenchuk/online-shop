import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';
import { AddItemInput } from './types/add-item.type';

const ITEM_WITH_PRODUCT = {
  id: true,
  quantity: true,
  productId: true,
  cartId: true,
  product: {
    select: {
      id: true,
      name: true,
      price: true,
      stock: true,
      images: {
        select: { url: true, isPrimary: true },
        orderBy: { isPrimary: 'desc' as const },
      },
    },
  },
} satisfies Prisma.CartItemSelect;

@Injectable()
export class CartRepository {
  constructor(private readonly db: DatabaseService) {}

  create(userId: string) {
    return this.db.cart.create({
      data: { user: { connect: { id: userId } } },
      include: {
        items: { select: ITEM_WITH_PRODUCT },
      },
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
      include: {
        items: { select: ITEM_WITH_PRODUCT },
      },
    });
  }

  getById(cartId: string) {
    return this.db.cart.findUnique({
      where: { id: cartId },
      include: {
        items: { select: ITEM_WITH_PRODUCT },
      },
    });
  }

  getAllItems(cartId: string) {
    return this.db.cartItem.findMany({
      where: { cartId },
      select: ITEM_WITH_PRODUCT,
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
      select: ITEM_WITH_PRODUCT,
    });
  }

  addItem(data: AddItemInput) {
    return this.db.cartItem.create({
      data,
      select: ITEM_WITH_PRODUCT,
    });
  }

  updateItem(cartItemId: string, data: Prisma.CartItemUpdateInput) {
    return this.db.cartItem.update({
      where: { id: cartItemId },
      data,
      select: ITEM_WITH_PRODUCT,
    });
  }

  removeItem(cartItemId: string) {
    return this.db.cartItem.delete({ where: { id: cartItemId } });
  }

  delete(cartId: string) {
    return this.db.cart.delete({ where: { id: cartId } });
  }
}
