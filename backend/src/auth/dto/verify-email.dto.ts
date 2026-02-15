import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class VerifyEmailDto {
  @ApiProperty({ description: 'Token that is singed to user for 30 min, included in link' })
  @IsString()
  @IsNotEmpty()
  token: string;
}
