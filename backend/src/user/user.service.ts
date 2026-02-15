import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { Prisma } from '@prisma/client';
import { hashPassword } from 'src/common/helpers/passwords/hash-password';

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
    console.log(email);

    return await this.repo.getByEmail(email);
  }

  async createUser(data: Prisma.UserCreateInput) {
    const hashedPassword = await hashPassword(data.password);

    return this.repo.create({
      ...data,
      password: hashedPassword,
    });
  }

  async updateUser(id: string, data: Prisma.UserUpdateInput) {
    const updateData = { ...data };

    if (data.password && typeof data.password === 'string') {
      updateData.password = await hashPassword(data.password);
    }

    return this.repo.update(id, updateData);
  }

  async deleteUser(id: string) {
    return this.repo.delete(id);
  }

  async markEmailVerified(id: string) {
    return await this.repo.markEmailVerified(id);
  }
}
