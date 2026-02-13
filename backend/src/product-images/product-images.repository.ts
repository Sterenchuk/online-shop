import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductImagesRepository {
  constructor(private readonly db: DatabaseService) {}

  createMany(productId: string, images: Omit<Prisma.ProductImageCreateInput, 'product'>[]) {
    return this.db.productImage.createMany({
      data: images.map((img, index) => ({
        productId,
        url: img.url,
        position: img.position ?? index,
        isPrimary: img.isPrimary ?? false,
      })),
    });
  }

  findManyByProductId(productId: string) {
    return this.db.productImage.findMany({
      where: { productId },
    });
  }

  findManyByIds(ids: string[]) {
    return this.db.productImage.findMany({
      where: { id: { in: ids } },
    });
  }

  findById(id: string) {
    return this.db.productImage.findUnique({
      where: { id },
    });
  }

  update(id: string, data: Prisma.ProductImageUpdateInput) {
    return this.db.productImage.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return this.db.productImage.delete({
      where: { id },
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

  clearPrimary(productId: string) {
    return this.db.productImage.updateMany({
      where: { productId },
      data: { isPrimary: false },
    });
  }
}
