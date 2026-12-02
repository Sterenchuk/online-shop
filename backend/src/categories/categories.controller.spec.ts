import { CategoriesController } from './categories.controller';

describe('CategoriesController', () => {
  let controller: CategoriesController;
  let service: any;
  beforeEach(() => {
    service = {
      findMany: jest.fn().mockResolvedValue([{ id: 'c1' }]),
      getById: jest.fn().mockResolvedValue({ id: 'c1' }),
      findChildren: jest.fn().mockResolvedValue([]),
      create: jest.fn().mockResolvedValue({ id: 'c1' }),
      update: jest.fn().mockResolvedValue({ id: 'c1' }),
      delete: jest.fn().mockResolvedValue(undefined),
    };
    controller = new CategoriesController(service);
  });

  it('covers list, lookup, children, create, update and delete endpoints', async () => {
    await expect(controller.findMany({ limit: 3 } as any)).resolves.toEqual({ data: [{ id: 'c1' }], success: true });
    expect(service.findMany).toHaveBeenCalledWith(undefined, 3);
    await expect(controller.getById('c1')).resolves.toMatchObject({ data: { id: 'c1' }, success: true });
    await expect(controller.findChildren('c1')).resolves.toMatchObject({ data: [], success: true });
    await expect(controller.create({ name: 'Desk' } as any)).resolves.toMatchObject({ success: true });
    await expect(controller.update('c1', { name: 'New' } as any)).resolves.toMatchObject({ success: true });
    await expect(controller.delete('c1')).resolves.toMatchObject({ data: null, success: true });
    expect(service.getById).toHaveBeenCalledWith('c1');
    expect(service.findChildren).toHaveBeenCalledWith('c1');
    expect(service.update).toHaveBeenCalledWith('c1', { name: 'New' });
    expect(service.delete).toHaveBeenCalledWith('c1');
  });
});
