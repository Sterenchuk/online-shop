import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class ProductsRepository {
  constructor(private readonly db: DatabaseService) {}

  create(categoryId: string, data: Omit<Prisma.ProductCreateInput, 'category'>) {
    return this.db.product.create({
      data: {
        ...data,
        category: { connect: { id: categoryId } },
      },
    });
  }

  findBySlug(slug: string) {
    return this.db.product.findUnique({ where: { slug } });
  }

  findById(id: string) {
    return this.db.product.findUnique({
      where: { id },
    });
  }

  findByIdWithImages(id: string) {
    return this.db.product.findUnique({
      where: { id },
      include: { images: true },
    });
  }

  findMany(where: Prisma.ProductWhereInput) {
    return this.db.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  update(id: string, data: Prisma.ProductUpdateInput) {
    return this.db.product.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return this.db.product.delete({
      where: { id },
    });
  }
}
