import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ description: 'Email to find user' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Password to verify user' })
  @IsString()
  @MinLength(6)
  password: string;
}
