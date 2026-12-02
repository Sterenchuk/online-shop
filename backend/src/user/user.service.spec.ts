import { BadRequestException, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';
import { verifyPassword } from '../common/helpers/passwords/verify-password';

describe('UserService', () => {
  let service: UserService;
  let repo: jest.Mocked<UserRepository>;
  beforeEach(() => {
    repo = {
      getAll: jest.fn(), findById: jest.fn(), getByIdWithPassword: jest.fn(), getByEmail: jest.fn(),
      create: jest.fn(), update: jest.fn(), delete: jest.fn(), markEmailVerified: jest.fn(),
    } as any;
    service = new UserService(repo);
  });

  it('lists and retrieves users, throwing when an ID is missing', async () => {
    repo.getAll.mockResolvedValue([] as any);
    await expect(service.getAllUsers()).resolves.toEqual([]);
    repo.findById.mockResolvedValue({ id: 'u1' } as any);
    await expect(service.getUserById('u1')).resolves.toEqual({ id: 'u1' });
    repo.findById.mockResolvedValue(null as any);
    await expect(service.getUserById('missing')).rejects.toBeInstanceOf(NotFoundException);
    repo.getByEmail.mockResolvedValue({ id: 'u1' } as any);
    await expect(service.getUserByEmail('u@example.com')).resolves.toEqual({ id: 'u1' });
  });

  it('hashes passwords on create and password updates', async () => {
    repo.create.mockImplementation(async (data: any) => data as any);
    const created = await service.createUser({ email: 'u@example.com', password: 'secret-123', name: 'User' } as any);
    expect(created.password).not.toBe('secret-123');
    await expect(verifyPassword('secret-123', created.password)).resolves.toBe(true);

    repo.update.mockImplementation(async (_id: any, data: any) => data as any);
    const updated = await service.updateUser('u1', { password: 'new-secret-123' } as any);
    expect(updated.password).not.toBe('new-secret-123');
    await expect(verifyPassword('new-secret-123', updated.password as string)).resolves.toBe(true);
  });

  it('updates Stripe IDs and profiles while preventing another user email collision', async () => {
    await service.updateStripeCustomerId('u1', 'cus_1');
    expect(repo.update).toHaveBeenCalledWith('u1', { stripeCustomerId: 'cus_1' });
    repo.getByEmail.mockResolvedValue({ id: 'u2' } as any);
    await expect(service.updateProfile('u1', { email: 'taken@example.com' })).rejects.toBeInstanceOf(BadRequestException);
    repo.getByEmail.mockResolvedValue({ id: 'u1' } as any);
    await service.updateProfile('u1', { email: 'same@example.com' });
    expect(repo.update).toHaveBeenLastCalledWith('u1', { email: 'same@example.com', isEmailVerified: false });
    await service.updateProfile('u1', { name: 'Updated' });
    expect(repo.update).toHaveBeenLastCalledWith('u1', { name: 'Updated' });
  });

  it('changes passwords only after verifying the current password and enforces length', async () => {
    const storedHash = await (await import('../common/helpers/passwords/hash-password')).hashPassword('current-secret');
    repo.getByIdWithPassword.mockResolvedValue({ password: storedHash } as any);
    await expect(service.changePassword('u1', 'wrong-secret', 'new-password')).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.changePassword('u1', 'current-secret', 'short')).rejects.toBeInstanceOf(BadRequestException);
    await service.changePassword('u1', 'current-secret', 'new-password');
    const savedHash = (repo.update.mock.calls.at(-1)?.[1] as any).password;
    await expect(verifyPassword('new-password', savedHash)).resolves.toBe(true);
    repo.getByIdWithPassword.mockResolvedValue(null as any);
    await expect(service.changePassword('missing', 'a', 'new-password')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('deletes users and marks email as verified', async () => {
    await service.deleteUser('u1');
    await service.markEmailVerified('u1');
    expect(repo.delete).toHaveBeenCalledWith('u1');
    expect(repo.markEmailVerified).toHaveBeenCalledWith('u1');
  });
});
