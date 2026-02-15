import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'test@test.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password', description: 'Make it more or equal 6 leteres' })
  @IsString()
  @MinLength(6)
  password: string;
}
