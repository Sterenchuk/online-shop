import { CategoriesRepository } from './categories.repositoty';
import { CategoriesService } from './categories.service';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let repo: jest.Mocked<CategoriesRepository>;
  beforeEach(() => {
    repo = { getBySlug: jest.fn().mockResolvedValue(null), create: jest.fn(), getById: jest.fn(), findChildren: jest.fn(), findMany: jest.fn(), update: jest.fn(), delete: jest.fn() } as any;
    service = new CategoriesService(repo);
  });

  it('creates a slug and adds increasing suffixes for collisions', async () => {
    repo.getBySlug.mockResolvedValueOnce({ id: 'a' } as any).mockResolvedValueOnce({ id: 'b' } as any);
    repo.create.mockResolvedValue({ id: 'c' } as any);
    await service.create({ name: 'Desk Lamp' } as any);
    expect(repo.create).toHaveBeenCalledWith(expect.objectContaining({ name: 'Desk Lamp', slug: 'desk-lamp-2' }));
  });

  it('delegates lookup, children, updates and deletion', async () => {
    await service.getById('c1');
    await service.findChildren('c1');
    await service.update('c1', { name: 'New' } as any);
    await service.delete('c1');
    expect(repo.getById).toHaveBeenCalledWith('c1');
    expect(repo.findChildren).toHaveBeenCalledWith('c1');
    expect(repo.update).toHaveBeenCalledWith('c1', { name: 'New' });
    expect(repo.delete).toHaveBeenCalledWith('c1');
  });

  it('filters root and child categories and forwards the limit', async () => {
    await service.findMany(undefined, 8);
    await service.findMany('parent-1', 5);
    expect(repo.findMany).toHaveBeenNthCalledWith(1, { parentId: null }, 8);
    expect(repo.findMany).toHaveBeenNthCalledWith(2, { parentId: 'parent-1' }, 5);
  });
});
