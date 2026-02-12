import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { createSlugFromName } from 'src/common/helpers/slug';
import { CategoriesRepository } from './categories.repositoty';
import { UpdateCategoryDto } from './dto/update-category.dto';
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

  async findByName(name: string, number: number = 1) {
    return this.repo.findByName(name, number);
  }

  async update(categoryId: string, dto: UpdateCategoryDto) {
    return this.repo.update(categoryId, {
      ...dto,
    });
  }

  //TODO implement for users submits
  async verifyCategory(categoryId: string) {}

  async delete(cateforyId: string) {
    return this.repo.delete(cateforyId);
  }
}
