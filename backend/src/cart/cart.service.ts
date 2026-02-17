import { Injectable, NotFoundException } from '@nestjs/common';
import { CartRepository } from './cart.repository';

@Injectable()
export class CartService {
  constructor(private readonly repo: CartRepository) {}

  async getOrCreateCart(userId: string) {
    const cart = await this.repo.getByUserId(userId);

    if (!cart) {
      return await this.repo.create(userId);
    }
    return cart;
  }

  async addItem(userId: string, productId: string, quantity: number = 1) {
    const cart = await this.getOrCreateCart(userId);

    const existingItem = cart.items.find((i) => i.productId === productId);

    if (existingItem) {
      return this.repo.updateItem(existingItem.id, {
        quantity: existingItem.quantity + quantity,
      });
    }

    return this.repo.addItem({
      cartId: cart.id,
      productId,
      quantity,
    });
  }

  async updateItem(cartItemId: string, quantityChange: number) {
    console.log(cartItemId);
    const item = await this.repo.getItemById(cartItemId);

    if (!item) throw new NotFoundException('Cart item not found');

    const newQuantity = item.quantity + quantityChange;

    if (newQuantity <= 0) {
      return this.repo.removeItem(cartItemId);
    }

    return this.repo.updateItem(cartItemId, { quantity: newQuantity });
  }

  async removeItem(cartItemId: string) {
    return this.repo.removeItem(cartItemId);
  }

  async getCart(userId: string) {
    const cart = await this.repo.getByUserId(userId);
    if (!cart) throw new NotFoundException('Cart not found');
    return cart;
  }

  async getAllItems(userId: string) {
    const cart = await this.getCart(userId);
    return cart.items;
  }

  async findItems(userId: string, filters: { name?: string }) {
    const cart = await this.getCart(userId);
    return this.repo.findItems(cart.id, filters);
  }

  async clearCart(userId: string) {
    const cart = await this.repo.getByUserId(userId);
    if (!cart) return null;

    for (const item of cart.items) {
      await this.repo.removeItem(item.id);
    }

    return this.repo.delete(cart.id);
  }
}
