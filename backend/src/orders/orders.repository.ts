import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma, OrderStatus } from '@prisma/client';

import { CreateOrderInput } from './types/create-order.type';
import { AddOrderItemsInput } from './types/add-order-items.type';
import { ORDER_DETAILS_SELECT } from './select-fields/order-details.select-fields';
import { ORDER_SUMMARY_SELECT } from './select-fields/order-summary.select-fields';
import { UpdateOrderInput } from './types/update-order.type';

@Injectable()
export class OrdersRepository {
  constructor(private readonly db: DatabaseService) {}

  withTransaction<T>(callback: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T> {
    return this.db.$transaction(callback);
  }

  create(userId: string, data: CreateOrderInput) {
    return this.db.order.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  getOrdersByUserId(userId: string, status?: OrderStatus) {
    return this.db.order.findMany({
      where: {
        userId,
        ...(status && { status }),
      },
      select: ORDER_SUMMARY_SELECT,
    });
  }

  getOrderById(orderId: string) {
    return this.db.order.findUnique({
      where: { id: orderId },
      select: ORDER_DETAILS_SELECT,
    });
  }

  getOrderWithItems(orderId: string) {
    return this.db.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
  }

  delete(orderId: string) {
    return this.db.order.delete({
      where: { id: orderId },
    });
  }

  getStatusById(orderId: string) {
    return this.db.order.findUnique({
      where: { id: orderId },
      select: { status: true },
    });
  }

  updateStatus(orderId: string, status: OrderStatus) {
    return this.db.order.update({
      where: { id: orderId },
      data: { status },
    });
  }

  updateStatusIfCurrent(orderId: string, currentStatus: OrderStatus, newStatus: OrderStatus) {
    return this.db.order.updateMany({
      where: {
        id: orderId,
        status: currentStatus,
      },
      data: {
        status: newStatus,
      },
    });
  }

  addItems(orderId: string, items: AddOrderItemsInput[]) {
    return this.db.orderItem.createMany({
      data: items.map((item) => ({
        orderId,
        productId: item.productId,
        productName: item.productName,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
      })),
    });
  }

  incrementProductStock(productId: string, quantity: number) {
    return this.db.product.update({
      where: { id: productId },
      data: {
        stock: {
          increment: quantity,
        },
      },
    });
  }

  decrementProductStockIfAvailable(productId: string, quantity: number) {
    return this.db.product.updateMany({
      where: {
        id: productId,
        stock: {
          gte: quantity,
        },
      },
      data: {
        stock: {
          decrement: quantity,
        },
      },
    });
  }

  incrementProductSalesCount(productId: string, quantity: number) {
    return this.db.product.update({
      where: { id: productId },
      data: {
        salesCount: {
          increment: quantity,
        },
      },
    });
  }

  decrementProductSalesCount(productId: string, quantity: number) {
    return this.db.product.update({
      where: { id: productId },
      data: {
        salesCount: {
          decrement: quantity,
        },
      },
    });
  }

  update(orderId: string, data: UpdateOrderInput) {
    return this.db.order.update({
      where: { id: orderId },
      data,
    });
  }
}
