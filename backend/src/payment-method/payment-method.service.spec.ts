import { BadRequestException, NotFoundException } from '@nestjs/common';
import { PaymentMethodRepository } from './payment-method.repository';
import { PaymentMethodService } from './payment-method.service';
import { StripeService } from '../stripe/stripe.service';
import { UserService } from '../user/user.service';

describe('PaymentMethodService', () => {
  let service: PaymentMethodService;
  let repo: jest.Mocked<PaymentMethodRepository>;
  let stripe: jest.Mocked<StripeService>;
  let users: jest.Mocked<UserService>;
  const method = { id: 'm1', userId: 'u1', stripePaymentMethodId: 'pm_1', isDefault: true } as any;
  beforeEach(() => {
    repo = { findByUserId: jest.fn(), findById: jest.fn(), unsetAllDefaults: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn() } as any;
    stripe = { retrievePaymentMethod: jest.fn(), attachPaymentMethod: jest.fn(), detachPaymentMethod: jest.fn(), createCustomer: jest.fn() } as any;
    users = { getUserById: jest.fn(), updateStripeCustomerId: jest.fn() } as any;
    service = new PaymentMethodService(repo, stripe, users);
  });

  it('lists and validates ownership of stored payment methods', async () => {
    repo.findByUserId.mockResolvedValue([method] as any);
    repo.findById.mockResolvedValue(method);
    await expect(service.getUserPaymentMethods('u1')).resolves.toEqual([method]);
    await expect(service.getPaymentMethodById('m1', 'u1')).resolves.toBe(method);
    await expect(service.getPaymentMethodById('m1', 'u2')).rejects.toBeInstanceOf(NotFoundException);
    repo.findById.mockResolvedValue(null as any);
    await expect(service.getPaymentMethodById('missing', 'u1')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('adds supported cards, creates a Stripe customer, and defaults first card', async () => {
    stripe.retrievePaymentMethod.mockResolvedValue({ card: { last4: '4242', brand: 'visa', exp_month: 5, exp_year: 2030 } } as any);
    users.getUserById.mockResolvedValue({ id: 'u1', email: 'u@example.com' } as any);
    stripe.createCustomer.mockResolvedValue({ id: 'cus_1' } as any);
    repo.findByUserId.mockResolvedValue([] as any);
    repo.create.mockResolvedValue(method);
    await service.addPaymentMethod('u1', 'pm_1', false);
    expect(users.updateStripeCustomerId).toHaveBeenCalledWith('u1', 'cus_1');
    expect(stripe.attachPaymentMethod).toHaveBeenCalledWith('pm_1', 'cus_1');
    expect(repo.create).toHaveBeenCalledWith('u1', expect.objectContaining({ last4: '4242', brand: 'visa', isDefault: true }));
  });

  it('rejects non-card methods and missing users', async () => {
    stripe.retrievePaymentMethod.mockResolvedValue({ card: null } as any);
    await expect(service.addPaymentMethod('u1', 'pm_bad', false)).rejects.toBeInstanceOf(BadRequestException);
    stripe.retrievePaymentMethod.mockResolvedValue({ card: { last4: '1', brand: 'visa', exp_month: 1, exp_year: 2030 } } as any);
    users.getUserById.mockResolvedValue(null as any);
    await expect(service.addPaymentMethod('u1', 'pm_1', false)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('sets defaults and removes cards, promoting another default', async () => {
    repo.findById.mockResolvedValue(method);
    await service.setDefault('m1', 'u1');
    expect(repo.unsetAllDefaults).toHaveBeenCalledWith('u1');
    stripe.retrievePaymentMethod.mockResolvedValue({ customer: 'cus_1' } as any);
    repo.findByUserId.mockResolvedValue([method, { id: 'm2' }] as any);
    await service.delete('m1', 'u1');
    expect(stripe.detachPaymentMethod).toHaveBeenCalledWith('pm_1');
    expect(repo.update).toHaveBeenCalledWith('m2', { isDefault: true });
    expect(repo.delete).toHaveBeenCalledWith('m1');
  });
});
