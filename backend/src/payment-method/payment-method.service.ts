import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PaymentMethodRepository } from './payment-method.repository';
import { StripeService } from 'src/stripe/stripe.service';

@Injectable()
export class PaymentMethodService {
  constructor(
    private readonly repo: PaymentMethodRepository,
    private readonly stripeService: StripeService,
  ) {}

  async getUserPaymentMethods(userId: string) {
    return this.repo.findByUserId(userId);
  }

  async getPaymentMethodById(paymentMethodId: string, userId: string) {
    const method = await this.repo.findById(paymentMethodId);

    if (!method) {
      throw new NotFoundException('Payment method not found');
    }

    if (method.userId !== userId) {
      throw new NotFoundException('Payment method not found');
    }

    return method;
  }

  async addPaymentMethod(userId: string, stripePaymentMethodId: string, isDefault: boolean) {
    const stripeMethod = await this.stripeService.retrievePaymentMethod(stripePaymentMethodId);

    if (!stripeMethod.card) {
      throw new BadRequestException('Only card payment methods are supported');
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

    await this.stripeService.detachPaymentMethod(method.stripePaymentMethodId);

    if (method.isDefault) {
      const others = await this.repo.findByUserId(userId);
      const nextDefault = others.find((m) => m.id !== paymentMethodId);
      if (nextDefault) {
        await this.repo.update(nextDefault.id, { isDefault: true });
      }
    }

    return this.repo.delete(paymentMethodId);
  }
}
