import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { CreateCategoryData } from './types/create-category.type';

@Injectable()
export class CategoriesRepository {
  constructor(private db: DatabaseService) {}

  create(data: CreateCategoryData) {
    const { parentId, ...rest } = data;

    return this.db.category.create({
      data: {
        ...rest,
        parent: parentId ? { connect: { id: parentId } } : undefined,
      },
      include: {
        parent: true,
        children: true,
      },
    });
  }

  getById(categoryId: string) {
    return this.db.category.findUnique({
      where: { id: categoryId },
      include: {
        parent: true,
        children: true,
        products: true,
      },
    });
  }

  findChildren(categoryId: string) {
    return this.db.category.findMany({
      where: { parentId: categoryId },
    });
  }

  findMany(where: Prisma.CategoryWhereInput, limit: number = 100) {
    return this.db.category.findMany({
      where,
      orderBy: { name: 'asc' },
      take: limit,
      include: {
        parent: true,
        children: true,
      },
    });
  }

  getBySlug(slug: string) {
    return this.db.category.findUnique({
      where: { slug },
    });
  }

  update(categoryId: string, data: Prisma.CategoryUpdateInput) {
    return this.db.category.update({
      where: { id: categoryId },
      data,
      include: {
        parent: true,
        children: true,
      },
    });
  }

  delete(categoryId: string) {
    return this.db.category.delete({
      where: { id: categoryId },
    });
  }
}
