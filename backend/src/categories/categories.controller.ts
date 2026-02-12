import { Controller, Post, Body, UseGuards, Get, Param, Query, Put, Delete } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CategoriesService } from './categories.service';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { RolesGuard } from 'src/auth/guards/role-auth.guard';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import { FinbByNameCategoryDto } from './dto/find-by-name-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('categories')
export class CategoriesController {
  constructor(private service: CategoriesService) {}

  @Post()
  async create(@Body() dto: CreateCategoryDto) {
    return this.service.create(dto);
  }

  @Get('/:categoryId')
  async getById(@Param('categoryId', UUIDValidationPipe) categoryId: string) {
    return this.service.getById(categoryId);
  }

  @Get()
  async findByName(@Query() dto: FinbByNameCategoryDto) {
    return this.service.findByName(dto.name, dto.numebr);
  }

  @Put('/:categoryId')
  async update(
    @Param('categoryId', UUIDValidationPipe) categoryId: string,
    @Body() dto: UpdateCategoryDto,
  ) {
    return this.service.update(categoryId, dto);
  }

  @Delete('/:categoryId')
  async delete(@Param('categoryId', UUIDValidationPipe) categoryId: string) {
    return this.service.delete(categoryId);
  }
}
