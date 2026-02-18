import {
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  Min,
  IsIn,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class FindManyProductsDto {
  @ApiPropertyOptional({
    description: 'Filter by product name (partial match)',
    minLength: 2,
    maxLength: 100,
    example: 'iPhone',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    description: 'Filter by product description (partial match)',
    minLength: 2,
    maxLength: 1024,
    example: 'OLED display',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(1024)
  description?: string;

  @ApiPropertyOptional({
    description: 'Minimum price in cents',
    example: 500,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  priceMin?: number;

  @ApiPropertyOptional({
    description: 'Maximum price in cents',
    example: 5000,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  priceMax?: number;

  @ApiPropertyOptional({
    description: 'Filter by category UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({
    description: 'Limit of products to send (pagination)',
    example: 50,
    default: 50,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;

  @ApiPropertyOptional({
    description: 'Offset (skip) of products to send (pagination)',
    example: 0,
    default: 0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset?: number;

  // --- New fields for flexible sorting and thresholds ---

  @ApiPropertyOptional({
    description: 'Sort by field',
    example: 'salesCount',
    enum: ['salesCount', 'averageRating', 'createdAt'],
    default: 'salesCount',
  })
  @IsOptional()
  @IsIn(['salesCount', 'averageRating', 'createdAt'])
  sortBy?: 'salesCount' | 'averageRating' | 'createdAt';

  @ApiPropertyOptional({
    description: 'Sort order',
    example: 'desc',
    enum: ['asc', 'desc'],
    default: 'desc',
  })
  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc';

  @ApiPropertyOptional({
    description: 'Minimum sales count for filtering',
    example: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  minSalesCount?: number;

  @ApiPropertyOptional({
    description: 'Minimum average rating for filtering',
    example: 4,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  minRating?: number;
}
