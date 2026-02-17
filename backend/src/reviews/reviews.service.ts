import { Injectable, NotFoundException } from '@nestjs/common';
import { ReviewsRepository } from './reviews.repository';
import { CreateReviewInput } from './types/create-review.type';
import { UpdateReviewInput } from './types/update-review.type';

@Injectable()
export class ReviewsService {
  constructor(private repo: ReviewsRepository) {}

  async create(userId: string, data: CreateReviewInput) {
    const review = await this.repo.create(userId, data);
    await this.recalculateProductRating(data.productId);
    return review;
  }

  async findById(reviewId: string) {
    const review = await this.repo.getReviewById(reviewId);
    if (!review) {
      throw new NotFoundException(`Review with ID ${reviewId} not found`);
    }
    return review;
  }

  async findByUserId(userId: string) {
    return await this.repo.getManyReviewsByUserId(userId);
  }

  async findByProductId(productId: string) {
    return await this.repo.getManyReviewsByproductId(productId);
  }

  async update(reviewId: string, userId: string, data: UpdateReviewInput) {
    const review = await this.findById(reviewId);

    if (review.userId !== userId) {
      throw new NotFoundException(`Review with ID ${reviewId} not found`);
    }

    const updatedReview = await this.repo.update(reviewId, data);

    // Recalculate rating if rating was updated
    if (data.rating !== undefined) {
      await this.recalculateProductRating(review.productId);
    }

    return updatedReview;
  }

  async delete(reviewId: string, userId: string) {
    const review = await this.findById(reviewId);

    if (review.userId !== userId) {
      throw new NotFoundException(`Review with ID ${reviewId} not found`);
    }

    await this.repo.delete(reviewId);
    await this.recalculateProductRating(review.productId);
  }

  private async recalculateProductRating(productId: string) {
    await this.repo.updateProductRating(productId);
  }
}
