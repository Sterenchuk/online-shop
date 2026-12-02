import { StripeService } from './stripe.service';

describe('StripeService', () => {
  let service: StripeService;
  let stripe: any;
  beforeEach(() => {
    service = new StripeService();
    stripe = (service as any).stripe;
    stripe.paymentIntents.create = jest.fn().mockResolvedValue({ id: 'pi1' });
    stripe.paymentIntents.retrieve = jest.fn().mockResolvedValue({ id: 'pi1' });
    stripe.paymentMethods.retrieve = jest.fn().mockResolvedValue({ id: 'pm1' });
    stripe.paymentMethods.attach = jest.fn().mockResolvedValue({ id: 'pm1' });
    stripe.paymentMethods.detach = jest.fn().mockResolvedValue({ id: 'pm1' });
    stripe.customers.create = jest.fn().mockResolvedValue({ id: 'cus1' });
    stripe.webhooks.constructEvent = jest.fn().mockReturnValue({ id: 'evt1' });
  });

  it('creates and retrieves payment intents and methods', async () => {
    await service.createPaymentIntent(1200, 'eur', { orderId: 'o1' }, 'cus1');
    expect(stripe.paymentIntents.create).toHaveBeenCalledWith({ amount: 1200, currency: 'eur', payment_method_types: ['card'], metadata: { orderId: 'o1' }, customer: 'cus1' });
    await service.createPaymentIntent(500);
    expect(stripe.paymentIntents.create).toHaveBeenLastCalledWith({ amount: 500, currency: 'usd', payment_method_types: ['card'], metadata: undefined });
    await service.retrievePaymentIntent('pi1');
    await service.retrievePaymentMethod('pm1');
    expect(stripe.paymentIntents.retrieve).toHaveBeenCalledWith('pi1');
    expect(stripe.paymentMethods.retrieve).toHaveBeenCalledWith('pm1');
  });

  it('attaches and detaches payment methods and creates customers', async () => {
    await service.attachPaymentMethod('pm1', 'cus1');
    await service.detachPaymentMethod('pm1');
    await service.createCustomer({ email: 'u@example.com', metadata: { userId: 'u1' } });
    expect(stripe.paymentMethods.attach).toHaveBeenCalledWith('pm1', { customer: 'cus1' });
    expect(stripe.paymentMethods.detach).toHaveBeenCalledWith('pm1');
    expect(stripe.customers.create).toHaveBeenCalledWith({ email: 'u@example.com', metadata: { userId: 'u1' } });
  });

  it('verifies webhook signatures using configured secret', () => {
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
    expect(service.constructEvent(Buffer.from('payload'), 'signature')).toEqual({ id: 'evt1' });
    expect(stripe.webhooks.constructEvent).toHaveBeenCalledWith(Buffer.from('payload'), 'signature', 'whsec_test');
    delete process.env.STRIPE_WEBHOOK_SECRET;
    expect(() => service.constructEvent('payload', 'signature')).toThrow('STRIPE_WEBHOOK_SECRET is not configured');
  });
});
