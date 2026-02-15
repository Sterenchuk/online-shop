import { Test, TestingModule } from '@nestjs/testing';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import type { IResponse } from 'src/common/interfaces/general.response';

describe('ReviewsController (unit)', () => {
  let controller: ReviewsController;
  let service: ReviewsService;

  const userId = 'user-123';
  const productId = 'product-456';
  const reviewId = 'review-789';

  const sampleReview: CreateReviewDto = {
    title: 'Great product',
    body: 'This product exceeded my expectations. Highly recommend!',
    rating: 5,
    productId,
  };

  const createdReview = {
    id: reviewId,
    userId,
    productId,
    title: sampleReview.title,
    body: sampleReview.body,
    rating: sampleReview.rating,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReviewsController],
      providers: [
        {
          provide: ReviewsService,
          useValue: {
            create: jest.fn().mockResolvedValue(createdReview),
            findById: jest.fn().mockResolvedValue(createdReview),
            findByUserId: jest.fn().mockResolvedValue([createdReview]),
            findByProductId: jest.fn().mockResolvedValue([createdReview]),
            update: jest.fn().mockResolvedValue({
              ...createdReview,
              title: 'Updated title',
              rating: 4,
            }),
            delete: jest.fn().mockResolvedValue(null),
          },
        },
      ],
    }).compile();

    controller = module.get<ReviewsController>(ReviewsController);
    service = module.get<ReviewsService>(ReviewsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a review', async () => {
    const result: IResponse<any> = await controller.create(userId, sampleReview);
    expect(result.success).toBe(true);
    expect(result.data.title).toBe(sampleReview.title);
    expect(result.data.rating).toBe(sampleReview.rating);
    expect(result.message).toBe('Review created successfully');
    expect(service.create).toHaveBeenCalledWith(userId, sampleReview);
  });

  it('should get review by ID', async () => {
    const result: IResponse<any> = await controller.getById(reviewId);
    expect(result.success).toBe(true);
    expect(result.data.id).toBe(reviewId);
    expect(service.findById).toHaveBeenCalledWith(reviewId);
  });

  it('should get all reviews by user ID', async () => {
    const result: IResponse<any[]> = await controller.getByUserId(userId);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(1);
    expect(result.data[0].userId).toBe(userId);
    expect(service.findByUserId).toHaveBeenCalledWith(userId);
  });

  it('should get all reviews by product ID', async () => {
    const result: IResponse<any[]> = await controller.getByProductId(productId);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(1);
    expect(result.data[0].productId).toBe(productId);
    expect(service.findByProductId).toHaveBeenCalledWith(productId);
  });

  it('should update a review', async () => {
    const updateDto: UpdateReviewDto = {
      title: 'Updated title',
      rating: 4,
    };
    const result: IResponse<any> = await controller.update(userId, reviewId, updateDto);
    expect(result.success).toBe(true);
    expect(result.data.title).toBe(updateDto.title);
    expect(result.data.rating).toBe(updateDto.rating);
    expect(result.message).toBe('Review updated successfully');
    expect(service.update).toHaveBeenCalledWith(reviewId, userId, updateDto);
  });

  it('should delete a review', async () => {
    const result: IResponse<null> = await controller.delete(userId, reviewId);
    expect(result.success).toBe(true);
    expect(result.data).toBeNull();
    expect(result.message).toBe('Review deleted successfully');
    expect(service.delete).toHaveBeenCalledWith(reviewId, userId);
  });
});
