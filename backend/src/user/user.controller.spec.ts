import { UserController } from './user.controller';

describe('UserController', () => {
  let controller: UserController;
  let service: any;
  beforeEach(() => {
    service = {
      getAllUsers: jest.fn().mockResolvedValue([{ id: 'u1' }]),
      getUserById: jest.fn().mockResolvedValue({ id: 'u1' }),
      createUser: jest.fn().mockResolvedValue({ id: 'u1' }),
      changePassword: jest.fn(), updateUser: jest.fn().mockResolvedValue({ id: 'u1' }),
      deleteUser: jest.fn(), updateProfile: jest.fn().mockResolvedValue({ id: 'u1' }),
    };
    controller = new UserController(service);
  });

  it('covers list, lookup and create endpoints', async () => {
    await expect(controller.getAllUsers()).resolves.toEqual({ data: [{ id: 'u1' }], success: true });
    await expect(controller.getUserById('u1')).resolves.toEqual({ data: { id: 'u1' }, success: true });
    await expect(controller.createUser({ email: 'u@example.com' } as any)).resolves.toMatchObject({ message: 'User created successfully' });
  });

  it('covers change password, update, delete and profile endpoints', async () => {
    await expect(controller.changePassword('u1', { currentPassword: 'old', newPassword: 'new' } as any)).resolves.toEqual({ data: null, success: true, message: 'Password changed successfully' });
    await expect(controller.updateUser('u1', { name: 'New' } as any)).resolves.toMatchObject({ message: 'User updated successfully' });
    await expect(controller.deleteUser('u1')).resolves.toMatchObject({ data: null, success: true });
    await expect(controller.getProfile('u1')).resolves.toEqual({ data: { id: 'u1' }, success: true });
    await expect(controller.updateProfile('u1', { name: 'New' } as any)).resolves.toMatchObject({ message: 'Profile updated successfully' });
    expect(service.changePassword).toHaveBeenCalledWith('u1', 'old', 'new');
    expect(service.updateProfile).toHaveBeenCalledWith('u1', { name: 'New' });
  });
});
