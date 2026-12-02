import { NotFoundException } from '@nestjs/common';
import { ShippingAddressRepository } from './shipping-address.repository';
import { ShippingAddressService } from './shipping-address.service';

describe('ShippingAddressService', () => {
  let service: ShippingAddressService;
  let repo: jest.Mocked<ShippingAddressRepository>;
  const address = { id: 'a1', userId: 'u1', isDefault: false } as any;
  beforeEach(() => {
    repo = { findByUserId: jest.fn(), findById: jest.fn(), unsetAllDefaults: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn() } as any;
    service = new ShippingAddressService(repo);
  });

  it('lists addresses and enforces address ownership', async () => {
    repo.findByUserId.mockResolvedValue([address] as any);
    await expect(service.getUserAddresses('u1')).resolves.toEqual([address]);
    repo.findById.mockResolvedValue(address);
    await expect(service.getAddressById('a1', 'u1')).resolves.toBe(address);
    await expect(service.getAddressById('a1', 'u2')).rejects.toBeInstanceOf(NotFoundException);
    repo.findById.mockResolvedValue(null as any);
    await expect(service.getAddressById('missing', 'u1')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('makes the first address default and clears prior defaults when requested', async () => {
    repo.findByUserId.mockResolvedValueOnce([] as any).mockResolvedValueOnce([address] as any);
    await service.create('u1', { label: 'Home' } as any);
    expect(repo.create).toHaveBeenCalledWith('u1', { label: 'Home', isDefault: true });
    await service.create('u1', { label: 'Office', isDefault: true } as any);
    expect(repo.unsetAllDefaults).toHaveBeenCalledWith('u1');
    expect(repo.create).toHaveBeenLastCalledWith('u1', { label: 'Office', isDefault: true });
  });

  it('updates, setting a default, and deletes while promoting another default', async () => {
    repo.findById.mockResolvedValue(address);
    await service.update('a1', 'u1', { city: 'Vienna' } as any);
    expect(repo.update).toHaveBeenCalledWith('a1', { city: 'Vienna' });
    await service.update('a1', 'u1', { isDefault: true } as any);
    expect(repo.unsetAllDefaults).toHaveBeenCalledWith('u1');
    await service.setDefault('a1', 'u1');
    expect(repo.update).toHaveBeenLastCalledWith('a1', { isDefault: true });

    repo.findById.mockResolvedValue({ ...address, isDefault: true });
    repo.findByUserId.mockResolvedValue([{ id: 'a1' }, { id: 'a2' }] as any);
    await service.delete('a1', 'u1');
    expect(repo.update).toHaveBeenCalledWith('a2', { isDefault: true });
    expect(repo.delete).toHaveBeenCalledWith('a1');
  });
});
