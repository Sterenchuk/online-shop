import { IsInt, IsOptional, IsString, IsUUID, MaxLength, MinLength, Min } from 'class-validator';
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
}
