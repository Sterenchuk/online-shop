import { NotFoundException } from '@nestjs/common';
import { CartRepository } from './cart.repository';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;
  let repo: jest.Mocked<CartRepository>;
  const emptyCart = { id: 'c1', items: [] } as any;
  beforeEach(() => {
    repo = {
      getByUserId: jest.fn(), create: jest.fn(), addItem: jest.fn(), updateItem: jest.fn(),
      getItemById: jest.fn(), removeItem: jest.fn(), findItems: jest.fn(), delete: jest.fn(),
    } as any;
    service = new CartService(repo);
  });

  it('gets an existing cart or creates one if absent', async () => {
    repo.getByUserId.mockResolvedValueOnce(emptyCart).mockResolvedValueOnce(null as any);
    repo.create.mockResolvedValue(emptyCart as any);
    await expect(service.getOrCreateCart('u1')).resolves.toBe(emptyCart);
    await expect(service.getOrCreateCart('u1')).resolves.toBe(emptyCart);
    expect(repo.create).toHaveBeenCalledWith('u1');
  });

  it('adds a new item and increments an existing item', async () => {
    repo.getByUserId.mockResolvedValue(emptyCart as any);
    repo.addItem.mockResolvedValue({ id: 'i1' } as any);
    await service.addItem('u1', 'p1');
    expect(repo.addItem).toHaveBeenCalledWith({ cartId: 'c1', productId: 'p1', quantity: 1 });

    repo.getByUserId.mockResolvedValue({ id: 'c1', items: [{ id: 'i1', productId: 'p1', quantity: 2 }] } as any);
    await service.addItem('u1', 'p1', 3);
    expect(repo.updateItem).toHaveBeenCalledWith('i1', { quantity: 5 });
  });

  it('updates, removes when quantity reaches zero, and reports a missing item', async () => {
    repo.getItemById.mockResolvedValue({ id: 'i1', quantity: 3 } as any);
    await service.updateItem('i1', 2);
    expect(repo.updateItem).toHaveBeenCalledWith('i1', { quantity: 5 });
    await service.updateItem('i1', -3);
    expect(repo.removeItem).toHaveBeenCalledWith('i1');
    repo.getItemById.mockResolvedValue(null as any);
    await expect(service.updateItem('missing', 1)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('delegates remove, get, item listing and filtered item search', async () => {
    repo.removeItem.mockResolvedValue(undefined as any);
    await service.removeItem('i1');
    repo.getByUserId.mockResolvedValue({ id: 'c1', items: ['i1'] } as any);
    await expect(service.getCart('u1')).resolves.toEqual({ id: 'c1', items: ['i1'] });
    await expect(service.getAllItems('u1')).resolves.toEqual(['i1']);
    repo.findItems.mockResolvedValue([] as any);
    await expect(service.findItems('u1', { name: 'mug' })).resolves.toEqual([]);
    expect(repo.findItems).toHaveBeenCalledWith('c1', { name: 'mug' });
    repo.getByUserId.mockResolvedValue(null as any);
    await expect(service.getCart('u1')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('clears every item and deletes the cart, and no-ops when absent', async () => {
    repo.getByUserId.mockResolvedValue({ id: 'c1', items: [{ id: 'i1' }, { id: 'i2' }] } as any);
    repo.removeItem.mockResolvedValue(undefined as any);
    repo.delete.mockResolvedValue({ id: 'c1' } as any);
    await service.clearCart('u1');
    expect(repo.removeItem.mock.calls).toEqual([['i1'], ['i2']]);
    expect(repo.delete).toHaveBeenCalledWith('c1');
    repo.getByUserId.mockResolvedValue(null as any);
    await expect(service.clearCart('u1')).resolves.toBeNull();
  });
});
