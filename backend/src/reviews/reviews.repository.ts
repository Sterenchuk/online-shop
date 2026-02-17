import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { CreateReviewInput } from './types/create-review.type';
import { UpdateReviewInput } from './types/update-review.type';

@Injectable()
export class ReviewsRepository {
  constructor(private db: DatabaseService) {}

  create(userId: string, data: CreateReviewInput) {
    const { productId, ...reviewData } = data;
    return this.db.review.create({
      data: {
        ...reviewData,
        user: { connect: { id: userId } },
        product: { connect: { id: productId } },
      },
    });
  }

  getReviewById(reviewId: string) {
    return this.db.review.findUnique({ where: { id: reviewId } });
  }

  getManyReviewsByUserId(userId: string) {
    return this.db.review.findMany({ where: { userId } });
  }

  getManyReviewsByproductId(productId: string) {
    return this.db.review.findMany({ where: { productId } });
  }

  update(reviewId: string, data: UpdateReviewInput) {
    return this.db.review.update({
      where: { id: reviewId },
      data,
    });
  }

  delete(reviewId: string) {
    return this.db.review.delete({ where: { id: reviewId } });
  }

  async updateProductRating(productId: string) {
    const stats = await this.db.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: true,
    });

    await this.db.product.update({
      where: { id: productId },
      data: {
        averageRating: stats._avg.rating || 0,
        reviewCount: stats._count,
      },
    });
  }
}
