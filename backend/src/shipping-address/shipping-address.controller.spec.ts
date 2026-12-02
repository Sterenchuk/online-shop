import { ShippingAddressController } from './shipping-address.controller';

describe('ShippingAddressController', () => {
  let controller: ShippingAddressController;
  let service: any;
  beforeEach(() => {
    service = {
      getUserAddresses: jest.fn().mockResolvedValue([{ id: 'a1' }]),
      getAddressById: jest.fn().mockResolvedValue({ id: 'a1' }),
      create: jest.fn().mockResolvedValue({ id: 'a1' }),
      update: jest.fn().mockResolvedValue({ id: 'a1' }),
      setDefault: jest.fn().mockResolvedValue({ id: 'a1' }),
      delete: jest.fn().mockResolvedValue(undefined),
    };
    controller = new ShippingAddressController(service);
  });

  it('covers list, get, create, update, default and delete endpoints', async () => {
    await expect(controller.getAddresses('u1')).resolves.toEqual({ data: [{ id: 'a1' }], success: true });
    await expect(controller.getAddress('u1', 'a1')).resolves.toMatchObject({ success: true, data: { id: 'a1' } });
    await expect(controller.create('u1', { label: 'Home' } as any)).resolves.toMatchObject({ message: 'Address created successfully' });
    await expect(controller.update('u1', 'a1', { city: 'Vienna' } as any)).resolves.toMatchObject({ message: 'Address updated successfully' });
    await expect(controller.setDefault('u1', 'a1')).resolves.toMatchObject({ message: 'Default address updated' });
    await expect(controller.delete('u1', 'a1')).resolves.toEqual({ data: null, success: true, message: 'Address deleted successfully' });
    expect(service.update).toHaveBeenCalledWith('a1', 'u1', { city: 'Vienna' });
    expect(service.setDefault).toHaveBeenCalledWith('a1', 'u1');
    expect(service.delete).toHaveBeenCalledWith('a1', 'u1');
  });
});
