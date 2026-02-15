import { PartialType } from '@nestjs/mapped-types';
import { CreateProductImageDto } from './create-product-image.dto';
import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class UpdateProductImageDto extends PartialType(CreateProductImageDto) {
  @ApiProperty({ description: 'Id for exsiting images' })
  @IsUUID()
  id: string;
}
