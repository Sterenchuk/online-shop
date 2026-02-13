import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  Put,
  Delete,
  UsePipes,
  ValidationPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/role-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import type { IResponse } from 'src/common/interfaces/general.response';

@ApiTags('reviews')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get review by ID' })
  @ApiParam({ name: 'id', description: 'UUID of the review' })
  async getById(@Param('id', UUIDValidationPipe) reviewId: string): Promise<IResponse<any>> {
    const review = await this.reviewsService.findById(reviewId);
    return { data: review, success: true };
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all reviews by user ID' })
  @ApiParam({ name: 'userId', description: 'UUID of the user' })
  async getByUserId(
    @Param('userId', UUIDValidationPipe) userId: string,
  ): Promise<IResponse<any[]>> {
    const reviews = await this.reviewsService.findByUserId(userId);
    return { data: reviews, success: true };
  }

  @Get('product/:productId')
  @ApiOperation({ summary: 'Get all reviews by product ID' })
  @ApiParam({ name: 'productId', description: 'UUID of the product' })
  async getByProductId(
    @Param('productId', UUIDValidationPipe) productId: string,
  ): Promise<IResponse<any[]>> {
    const reviews = await this.reviewsService.findByProductId(productId);
    return { data: reviews, success: true };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new review' })
  @ApiBody({ type: CreateReviewDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(
    @CurrentUser('sub', UUIDValidationPipe) userId: string,
    @Body() dto: CreateReviewDto,
  ): Promise<IResponse<any>> {
    const review = await this.reviewsService.create(userId, dto);
    return { data: review, success: true, message: 'Review created successfully' };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a review' })
  @ApiParam({ name: 'id', description: 'UUID of the review' })
  @ApiBody({ type: UpdateReviewDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async update(
    @CurrentUser('sub', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) reviewId: string,
    @Body() dto: UpdateReviewDto,
  ): Promise<IResponse<any>> {
    const review = await this.reviewsService.update(reviewId, userId, dto);
    return { data: review, success: true, message: 'Review updated successfully' };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a review' })
  @ApiParam({ name: 'id', description: 'UUID of the review' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @CurrentUser('sub', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) reviewId: string,
  ): Promise<IResponse<null>> {
    await this.reviewsService.delete(reviewId, userId);
    return { data: null, success: true, message: 'Review deleted successfully' };
  }
}
