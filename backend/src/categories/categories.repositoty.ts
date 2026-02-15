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
    });
  }

  getById(categorrId: string) {
    return this.db.category.findUnique({ where: { id: categorrId } });
  }

  findByName(name: string, number: number) {
    return this.db.category.findMany({
      where: { name: { contains: name, mode: 'insensitive' } },
      orderBy: { name: 'desc' },
      take: number,
    });
  }

  getBySlug(slug: string) {
    return this.db.category.findUnique({ where: { id: slug } });
  }

  update(categorrId: string, data: Prisma.CategoryUpdateInput) {
    return this.db.category.update({ where: { id: categorrId }, data });
  }

  delete(categorrId: string) {
    return this.db.category.delete({ where: { id: categorrId } });
  }
}
