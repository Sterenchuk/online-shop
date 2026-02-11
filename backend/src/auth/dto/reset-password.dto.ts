import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @ApiProperty({ description: 'New password for user' })
  @IsString()
  @MinLength(6)
  @MaxLength(32)
  password: string;

  @ApiProperty({ description: 'Token asigned to user, included in link from forgot the password.' })
  @IsString()
  @IsNotEmpty()
  token: string;
}
