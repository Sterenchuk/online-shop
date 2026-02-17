import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateProfileDto extends PartialType(
  OmitType(CreateUserDto, ['role', 'password'] as const),
) {}
