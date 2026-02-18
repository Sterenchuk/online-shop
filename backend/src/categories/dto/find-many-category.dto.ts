import { IsNumber, IsOptional, IsString, MaxLength, Max, Min, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class FindManyCategoryDto {
  @ApiPropertyOptional({
    description: 'Filter by parent category ID to get children',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsOptional()
  @IsString()
  parentId?: string;

  @ApiPropertyOptional({
    description: 'Limit number of results',
    example: 10,
    minimum: 2,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(2)
  @Max(100)
  limit?: number;
}
