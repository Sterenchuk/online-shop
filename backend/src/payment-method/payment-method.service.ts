import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PaymentMethodRepository } from './payment-method.repository';
import { StripeService } from 'src/stripe/stripe.service';
import { UserService } from 'src/user/user.service';

@Injectable()
export class PaymentMethodService {
  constructor(
    private readonly repo: PaymentMethodRepository,
    private readonly stripeService: StripeService,
    private readonly usersService: UserService,
  ) {}

  async getUserPaymentMethods(userId: string) {
    return this.repo.findByUserId(userId);
  }

  async getPaymentMethodById(paymentMethodId: string, userId: string) {
    const method = await this.repo.findById(paymentMethodId);

    if (!method || method.userId !== userId) {
      throw new NotFoundException('Payment method not found');
    }

    return method;
  }

  async addPaymentMethod(userId: string, stripePaymentMethodId: string, isDefault: boolean) {
    const stripeMethod = await this.stripeService.retrievePaymentMethod(stripePaymentMethodId);

    if (!stripeMethod.card) {
      throw new BadRequestException('Only card payment methods are supported');
    }

    const stripeCustomerId = await this.getOrCreateStripeCustomer(userId);
    try {
      await this.stripeService.attachPaymentMethod(stripePaymentMethodId, stripeCustomerId);
    } catch (err: any) {
      if (!err?.message?.includes('already been attached')) throw err;
    }

    if (isDefault) {
      await this.repo.unsetAllDefaults(userId);
    }

    const existing = await this.repo.findByUserId(userId);
    const isFirstMethod = existing.length === 0;

    return this.repo.create(userId, {
      last4: stripeMethod.card.last4,
      brand: stripeMethod.card.brand,
      expiryMonth: stripeMethod.card.exp_month,
      expiryYear: stripeMethod.card.exp_year,
      stripePaymentMethodId,
      isDefault: isDefault || isFirstMethod,
    });
  }

  async setDefault(paymentMethodId: string, userId: string) {
    await this.getPaymentMethodById(paymentMethodId, userId);
    await this.repo.unsetAllDefaults(userId);
    return this.repo.update(paymentMethodId, { isDefault: true });
  }

  async delete(paymentMethodId: string, userId: string) {
    const method = await this.getPaymentMethodById(paymentMethodId, userId);

    try {
      const pm = await this.stripeService.retrievePaymentMethod(method.stripePaymentMethodId);
      if (pm.customer) {
        await this.stripeService.detachPaymentMethod(method.stripePaymentMethodId);
      }
    } catch (err) {
      return this.repo.delete(paymentMethodId);
    }

    if (method.isDefault) {
      const others = await this.repo.findByUserId(userId);
      const nextDefault = others.find((m) => m.id !== paymentMethodId);
      if (nextDefault) {
        await this.repo.update(nextDefault.id, { isDefault: true });
      }
    }

    return this.repo.delete(paymentMethodId);
  }

  private async getOrCreateStripeCustomer(userId: string): Promise<string> {
    const user = await this.usersService.getUserById(userId);
    if (!user) throw new NotFoundException('User not found');

    if (user.stripeCustomerId) {
      return user.stripeCustomerId;
    }

    const customer = await this.stripeService.createCustomer({
      email: user.email,
      metadata: { userId },
    });

    await this.usersService.updateStripeCustomerId(userId, customer.id);

    return customer.id;
  }
}
