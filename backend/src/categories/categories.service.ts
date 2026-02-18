import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { createSlugFromName } from 'src/common/helpers/slug';
import { CategoriesRepository } from './categories.repositoty';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class CategoriesService {
  constructor(private repo: CategoriesRepository) {}

  async create(dto: CreateCategoryDto) {
    const baseSlug = createSlugFromName(dto.name);
    let slug = baseSlug;
    let i = 1;
    while (await this.repo.getBySlug(slug)) {
      slug = `${baseSlug}-${i++}`;
    }

    return this.repo.create({
      name: dto.name,
      parentId: dto.parentId,
      imageUrl: dto.imageUrl,
      slug,
    });
  }

  async getById(categoryId: string) {
    return this.repo.getById(categoryId);
  }

  findChildren(categoryId: string) {
    return this.repo.findChildren(categoryId);
  }

  async findMany(parentId?: string, limit?: number) {
    const where: Prisma.CategoryWhereInput = {};

    if (parentId) {
      where.parentId = parentId;
    } else {
      where.parentId = null;
    }

    return this.repo.findMany(where, limit);
  }

  async update(categoryId: string, dto: UpdateCategoryDto) {
    return this.repo.update(categoryId, {
      ...dto,
    });
  }

  // TODO implement for users submits
  async verifyCategory(categoryId: string) {}

  async delete(categoryId: string) {
    return this.repo.delete(categoryId);
  }
}
