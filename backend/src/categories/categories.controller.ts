import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  Query,
  Put,
  Delete,
  UsePipes,
  ValidationPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { FindManyCategoryDto } from './dto/find-many-category.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/role-auth.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import type { IResponse } from 'src/common/interfaces/general.response';

@ApiTags('categories')
@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly service: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'Get many categories' })
  async findMany(@Query() dto: FindManyCategoryDto): Promise<IResponse<any>> {
    const categories = await this.service.findMany(dto.parentId, dto.limit);

    return { data: categories, success: true };
  }

  @Get('/:categoryId')
  @ApiOperation({ summary: 'Get category by ID' })
  @ApiParam({ name: 'categoryId', description: 'UUID of the category' })
  async getById(
    @Param('categoryId', UUIDValidationPipe) categoryId: string,
  ): Promise<IResponse<any>> {
    const category = await this.service.getById(categoryId);

    return { data: category, success: true };
  }

  @Get('/:categoryId/children')
  @ApiOperation({ summary: 'Get category children by ID' })
  @ApiParam({ name: 'categoryId', description: 'UUID of the category' })
  async findChildren(
    @Param('categoryId', UUIDValidationPipe) categoryId: string,
  ): Promise<IResponse<any>> {
    const children = await this.service.findChildren(categoryId);

    return { data: children, success: true };
  }

  // 🔒 ADMIN ONLY

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post()
  @ApiOperation({ summary: 'Create new category (ADMIN)' })
  @ApiBody({ type: CreateCategoryDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(@Body() dto: CreateCategoryDto): Promise<IResponse<any>> {
    const category = await this.service.create(dto);

    return {
      data: category,
      success: true,
      message: 'Category created successfully',
    };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Put('/:categoryId')
  @ApiOperation({ summary: 'Update category (ADMIN)' })
  @ApiParam({ name: 'categoryId', description: 'UUID of the category' })
  @ApiBody({ type: UpdateCategoryDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async update(
    @Param('categoryId', UUIDValidationPipe) categoryId: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<IResponse<any>> {
    const updated = await this.service.update(categoryId, dto);

    return {
      data: updated,
      success: true,
      message: 'Category updated successfully',
    };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete('/:categoryId')
  @ApiOperation({ summary: 'Delete category (ADMIN)' })
  @ApiParam({ name: 'categoryId', description: 'UUID of the category' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('categoryId', UUIDValidationPipe) categoryId: string,
  ): Promise<IResponse<null>> {
    await this.service.delete(categoryId);

    return {
      data: null,
      success: true,
      message: 'Category deleted successfully',
    };
  }
}
