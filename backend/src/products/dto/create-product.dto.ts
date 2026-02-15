import {
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
  Min,
  IsBoolean,
  IsUUID,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateProductImageDto } from 'src/product-images/dto/create-product-image.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Shirt', description: 'Name in range of 2-100 characters' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 1000, description: 'Price in cents, minimum is 1' })
  @IsNumber()
  @Min(1)
  price: number;

  @ApiProperty({ example: 10, description: 'Stock, minimum is 0' })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: true, description: 'Is product featured/popular' })
  @IsBoolean()
  isFeatured: boolean;

  @ApiProperty({
    example: 'Black shirt made of cotton',
    description: 'Description in range of 2-1024 characters',
  })
  @IsString()
  @MinLength(2)
  @MaxLength(1024)
  description: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Category UUID',
  })
  @IsUUID()
  categoryId: string;

  @ApiProperty({
    description: 'Array of product images',
    type: () => [CreateProductImageDto],
    example: [
      { url: 'https://example.com/img1.jpg', position: 0, isPrimary: true },
      { url: 'https://example.com/img2.jpg', position: 1, isPrimary: false },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateProductImageDto)
  images: CreateProductImageDto[];
}
