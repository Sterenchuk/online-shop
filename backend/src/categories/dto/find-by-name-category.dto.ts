import { IsNumber, IsOptional, IsString, MaxLength, Max, Min, MinLength } from 'class-validator';

export class FinbByNameCategoryDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsNumber()
  @Min(2)
  @Max(20)
  numebr?: number;
}
