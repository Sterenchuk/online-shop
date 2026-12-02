import { NotFoundException } from '@nestjs/common';
import { ReviewsRepository } from './reviews.repository';
import { ReviewsService } from './reviews.service';

describe('ReviewsService', () => {
  let service: ReviewsService;
  let repo: jest.Mocked<ReviewsRepository>;
  beforeEach(() => {
    repo = { create: jest.fn(), getReviewById: jest.fn(), getManyReviewsByUserId: jest.fn(), getManyReviewsByProductId: jest.fn(), update: jest.fn(), delete: jest.fn(), updateProductRating: jest.fn() } as any;
    service = new ReviewsService(repo);
  });

  it('creates and recalculates product rating', async () => {
    repo.create.mockResolvedValue({ id: 'r1' } as any);
    await service.create('u1', { productId: 'p1', rating: 5 } as any);
    expect(repo.create).toHaveBeenCalledWith('u1', { productId: 'p1', rating: 5 });
    expect(repo.updateProductRating).toHaveBeenCalledWith('p1');
  });

  it('looks up reviews and rejects unknown IDs', async () => {
    repo.getReviewById.mockResolvedValue({ id: 'r1' } as any);
    await expect(service.findById('r1')).resolves.toEqual({ id: 'r1' });
    repo.getReviewById.mockResolvedValue(null as any);
    await expect(service.findById('bad')).rejects.toBeInstanceOf(NotFoundException);
    await service.findByUserId('u1');
    await service.findByProductId('p1');
    expect(repo.getManyReviewsByUserId).toHaveBeenCalledWith('u1');
    expect(repo.getManyReviewsByProductId).toHaveBeenCalledWith('p1');
  });

  it('updates owned reviews and only recalculates when rating changes', async () => {
    repo.getReviewById.mockResolvedValue({ id: 'r1', userId: 'u1', productId: 'p1' } as any);
    repo.update.mockResolvedValue({ id: 'r1' } as any);
    await service.update('r1', 'u1', { title: 'Good' } as any);
    expect(repo.updateProductRating).not.toHaveBeenCalled();
    await service.update('r1', 'u1', { rating: 4 } as any);
    expect(repo.updateProductRating).toHaveBeenCalledWith('p1');
    await expect(service.update('r1', 'u2', {} as any)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('deletes an owned review and recalculates rating', async () => {
    repo.getReviewById.mockResolvedValue({ id: 'r1', userId: 'u1', productId: 'p1' } as any);
    await service.delete('r1', 'u1');
    expect(repo.delete).toHaveBeenCalledWith('r1');
    expect(repo.updateProductRating).toHaveBeenCalledWith('p1');
  });
});
