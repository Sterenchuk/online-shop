import { IsInt } from 'class-validator';

export class UpdateItemDto {
  @IsInt()
  quantityChange: number;
}
