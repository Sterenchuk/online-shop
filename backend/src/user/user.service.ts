import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { Prisma } from '@prisma/client';
import { hashPassword } from 'src/common/helpers/passwords/hash-password';
import { verifyPassword } from 'src/common/helpers/passwords/verify-password';

@Injectable()
export class UserService {
  constructor(private readonly repo: UserRepository) {}

  async getAllUsers() {
    return this.repo.getAll();
  }

  async getUserById(id: string) {
    const user = await this.repo.findById(id);

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  async getUserByEmail(email: string) {
    return await this.repo.getByEmail(email);
  }

  async createUser(data: Prisma.UserCreateInput) {
    const hashedPassword = await hashPassword(data.password);

    return this.repo.create({
      ...data,
      password: hashedPassword,
    });
  }

  async updateStripeCustomerId(userId: string, stripeCustomerId: string) {
    return this.repo.update(userId, { stripeCustomerId });
  }

  async updateUser(id: string, data: Prisma.UserUpdateInput) {
    const updateData = { ...data };

    if (data.password && typeof data.password === 'string') {
      updateData.password = await hashPassword(data.password);
    }

    return this.repo.update(id, updateData);
  }

  async updateProfile(id: string, data: { name?: string; email?: string }) {
    if (data.email) {
      const existing = await this.repo.getByEmail(data.email);
      if (existing && existing.id !== id) {
        throw new BadRequestException('Email is already in use');
      }
      return this.repo.update(id, { ...data, isEmailVerified: false });
    }

    return this.repo.update(id, data);
  }

  async changePassword(id: string, currentPassword: string, newPassword: string) {
    const user = await this.repo.getByIdWithPassword(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isValid = await verifyPassword(currentPassword, user.password);
    if (!isValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    if (newPassword.length < 8) {
      throw new BadRequestException('Password must be at least 8 characters');
    }

    const hashedPassword = await hashPassword(newPassword);
    await this.repo.update(id, { password: hashedPassword });
  }

  async deleteUser(id: string) {
    return this.repo.delete(id);
  }

  async markEmailVerified(id: string) {
    return await this.repo.markEmailVerified(id);
  }
}
