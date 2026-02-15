import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsUrl, Min } from 'class-validator';

export class CreateProductImageDto {
  @ApiProperty({ description: 'Url for image' })
  @IsUrl()
  url: string;

  @ApiProperty({ example: 1, description: 'Order for render' })
  @IsOptional()
  @IsInt()
  @Min(0)
  position?: number;

  @ApiProperty({ description: 'Is foto will be shown on preview' })
  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;
}
