import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';
import { IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { UpdateProductImageDto } from 'src/product-images/dto/update-product-image.dto';

export class UpdateProductDto extends PartialType(OmitType(CreateProductDto, ['images'] as const)) {
  @ApiPropertyOptional({
    description: 'Update product images',
    type: () => [UpdateProductImageDto],
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateProductImageDto)
  images?: UpdateProductImageDto[];
}
