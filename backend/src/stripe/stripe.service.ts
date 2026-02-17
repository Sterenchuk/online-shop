import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'test_key', {
      apiVersion: '2026-01-28.clover',
    });
  }

  async createPaymentIntent(amount: number, currency = 'usd', metadata?: Record<string, string>) {
    return this.stripe.paymentIntents.create({
      amount,
      currency,
      payment_method_types: ['card'],
      metadata,
    });
  }

  async retrievePaymentIntent(id: string) {
    return this.stripe.paymentIntents.retrieve(id);
  }

  async retrievePaymentMethod(id: string) {
    return this.stripe.paymentMethods.retrieve(id);
  }

  async detachPaymentMethod(id: string) {
    return this.stripe.paymentMethods.detach(id);
  }

  constructEvent(rawBody: Buffer | string, signature: string): Stripe.Event {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      throw new Error('STRIPE_WEBHOOK_SECRET is not configured');
    }

    return this.stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  }
}
