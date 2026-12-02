import { PaymentMethodController } from './payment-method.controller';

describe('PaymentMethodController', () => {
  let controller: PaymentMethodController;
  let service: any;
  beforeEach(() => {
    service = {
      getUserPaymentMethods: jest.fn().mockResolvedValue([{ id: 'm1' }]),
      getPaymentMethodById: jest.fn().mockResolvedValue({ id: 'm1' }),
      addPaymentMethod: jest.fn().mockResolvedValue({ id: 'm1' }),
      setDefault: jest.fn().mockResolvedValue({ id: 'm1' }),
      delete: jest.fn().mockResolvedValue(undefined),
    };
    controller = new PaymentMethodController(service);
  });

  it('covers list, get, add, set default and delete endpoints', async () => {
    await expect(controller.getPaymentMethods('u1')).resolves.toEqual({ data: [{ id: 'm1' }], success: true });
    await expect(controller.getPaymentMethod('u1', 'm1')).resolves.toEqual({ data: { id: 'm1' }, success: true });
    await expect(controller.add('u1', { stripePaymentMethodId: 'pm1' } as any)).resolves.toMatchObject({ success: true });
    await expect(controller.setDefault('u1', 'm1')).resolves.toMatchObject({ success: true });
    await expect(controller.delete('u1', 'm1')).resolves.toMatchObject({ success: true });
    expect(service.getPaymentMethodById).toHaveBeenCalledWith('m1', 'u1');
    expect(service.addPaymentMethod).toHaveBeenCalledWith('u1', 'pm1', false);
    expect(service.setDefault).toHaveBeenCalledWith('m1', 'u1');
    expect(service.delete).toHaveBeenCalledWith('m1', 'u1');
  });
});
