import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ShippingAddressRepository } from './shipping-address.repository';
import { CreateShippingAddressType } from './types/create-shipping-address.type';
import { UpdateShippingAddressType } from './types/update-shipping-address.type';

@Injectable()
export class ShippingAddressService {
  constructor(private readonly repo: ShippingAddressRepository) {}

  async getUserAddresses(userId: string) {
    return this.repo.findByUserId(userId);
  }

  async getAddressById(addressId: string, userId: string) {
    const address = await this.repo.findById(addressId);

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    if (address.userId !== userId) {
      throw new NotFoundException('Address not found');
    }

    return address;
  }

  async create(userId: string, data: CreateShippingAddressType) {
    if (data.isDefault) {
      await this.repo.unsetAllDefaults(userId);
    }

    const existing = await this.repo.findByUserId(userId);
    const isFirstAddress = existing.length === 0;

    return this.repo.create(userId, {
      ...data,
      isDefault: data.isDefault || isFirstAddress,
    });
  }

  async update(addressId: string, userId: string, data: UpdateShippingAddressType) {
    const address = await this.getAddressById(addressId, userId);

    if (data.isDefault) {
      await this.repo.unsetAllDefaults(userId);
    }

    return this.repo.update(addressId, data);
  }

  async setDefault(addressId: string, userId: string) {
    await this.getAddressById(addressId, userId);
    await this.repo.unsetAllDefaults(userId);
    return this.repo.update(addressId, { isDefault: true });
  }

  async delete(addressId: string, userId: string) {
    const address = await this.getAddressById(addressId, userId);

    if (address.isDefault) {
      const others = await this.repo.findByUserId(userId);
      const nextDefault = others.find((a) => a.id !== addressId);
      if (nextDefault) {
        await this.repo.update(nextDefault.id, { isDefault: true });
      }
    }

    return this.repo.delete(addressId);
  }
}
