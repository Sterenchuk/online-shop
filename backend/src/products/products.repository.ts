import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { FindManyOptions } from './types/find-many-products.type';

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

  findBySlug(slug: string, excludeId?: string) {
    return this.db.product.findFirst({
      where: {
        slug,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });
  }

  findById(id: string) {
    return this.db.product.findUnique({
      where: { id },
    });
  }

  findByIdWithImages(id: string) {
    return this.db.product.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { position: 'asc' },
        },
      },
    });
  }

  findMany(where: Prisma.ProductWhereInput, options: FindManyOptions = {}) {
    const { orderBy = { createdAt: 'desc' }, take = 50, skip = 0 } = options;

    return this.db.product.findMany({
      where,
      orderBy,
      take,
      skip,
      include: {
        images: { where: { isPrimary: true } },
      },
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

  // --- IMAGES ----

  async addImages(
    productId: string,
    images: { url: string; position?: number; isPrimary?: boolean }[],
  ) {
    return this.db.productImage.createMany({
      data: images.map((img, index) => ({
        productId,
        url: img.url,
        position: img.position ?? index,
        isPrimary: img.isPrimary ?? false,
      })),
    });
  }

  findImagesByProductId(productId: string) {
    return this.db.productImage.findMany({
      where: { productId },
      orderBy: { position: 'asc' },
    });
  }

  findImageById(id: string) {
    return this.db.productImage.findUnique({
      where: { id },
    });
  }

  updateImage(id: string, data: Prisma.ProductImageUpdateInput) {
    return this.db.productImage.update({
      where: { id },
      data,
    });
  }

  deleteImage(id: string) {
    return this.db.productImage.delete({
      where: { id },
    });
  }

  clearPrimary(productId: string) {
    return this.db.productImage.updateMany({
      where: { productId },
      data: { isPrimary: false },
    });
  }

  async setPrimary(productId: string, imageId: string) {
    return this.db.$transaction([
      this.db.productImage.updateMany({
        where: { productId },
        data: { isPrimary: false },
      }),
      this.db.productImage.update({
        where: { id: imageId },
        data: { isPrimary: true },
      }),
    ]);
  }
}
