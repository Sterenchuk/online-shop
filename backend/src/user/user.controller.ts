import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UsePipes,
  ValidationPipe,
  HttpCode,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UUIDValidationPipe } from '../common/pipes/uuid-validation.pipe';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import type { IResponse } from '../common/interfaces/general.response';
import { SafeUser } from './entities/user.entity';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/cnahge-password.dto';

@UseGuards(JwtAuthGuard)
@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  async getAllUsers(): Promise<IResponse<SafeUser[]>> {
    const users = await this.userService.getAllUsers();
    return { data: users, success: true };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'UUID of the user' })
  async getUserById(@Param('id', UUIDValidationPipe) id: string): Promise<IResponse<SafeUser>> {
    const user = await this.userService.getUserById(id);
    return { data: user, success: true };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async createUser(@Body() data: CreateUserDto): Promise<IResponse<SafeUser>> {
    const user = await this.userService.createUser(data);
    return { data: user, success: true, message: 'User created successfully' };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiParam({ name: 'id', description: 'UUID of the user' })
  @ApiBody({ type: UpdateUserDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async updateUser(
    @Param('id', UUIDValidationPipe) id: string,
    @Body() data: UpdateUserDto,
  ): Promise<IResponse<SafeUser>> {
    const user = await this.userService.updateUser(id, data);
    return { data: user, success: true, message: 'User updated successfully' };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user' })
  @ApiParam({ name: 'id', description: 'UUID of the user' })
  async deleteUser(@Param('id', UUIDValidationPipe) id: string): Promise<IResponse<null>> {
    await this.userService.deleteUser(id);
    return { data: null, success: true, message: 'User deleted successfully' };
  }

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  async getProfile(@CurrentUser('id', UUIDValidationPipe) userId: string): Promise<IResponse<any>> {
    const user = await this.userService.getUserById(userId);
    return { data: user, success: true };
  }

  @Put('profile')
  @ApiOperation({ summary: 'Update user profile (name, email)' })
  @ApiBody({ type: UpdateProfileDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async updateProfile(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Body() dto: UpdateProfileDto,
  ): Promise<IResponse<any>> {
    const user = await this.userService.updateProfile(userId, dto);
    return { data: user, success: true, message: 'Profile updated successfully' };
  }

  @Put('password')
  @ApiOperation({ summary: 'Change password' })
  @ApiBody({ type: ChangePasswordDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async changePassword(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Body() dto: ChangePasswordDto,
  ): Promise<IResponse<null>> {
    await this.userService.changePassword(userId, dto.currentPassword, dto.newPassword);
    return { data: null, success: true, message: 'Password changed successfully' };
  }
}
