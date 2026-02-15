import { CreateReviewInput } from './create-review.type';

export type UpdateReviewInput = Omit<Partial<CreateReviewInput>, 'userId' | 'productId'>;
