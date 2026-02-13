import { IsString, IsUUID, MaxLength, MinLength, IsInt, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  title: string;

  @IsString()
  @MinLength(2)
  @MaxLength(1024)
  body: string;

  @IsInt()
  @Max(5)
  @Min(1)
  rating: number;

  @IsUUID()
  productId: string;
}
