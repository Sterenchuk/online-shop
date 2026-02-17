import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ProductsRepository } from './products.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { createSlugFromName } from 'src/common/helpers/slug';
import { FindManyProductsArgs } from './types/find-many-products.type';

@Injectable()
export class ProductsService {
  constructor(private readonly repo: ProductsRepository) {}

  async create(data: CreateProductDto) {
    const { images, categoryId, ...productData } = data;

    // Generate unique slug
    const baseSlug = await createSlugFromName(productData.name);
    let slug = baseSlug;
    let counter = 1;

    while (await this.repo.findBySlug(slug)) {
      slug = `${baseSlug}-${counter++}`;
    }

    const product = await this.repo.create(categoryId, {
      ...productData,
      slug,
    });

    if (images?.length) {
      await this.addImages(product.id, images);
    }

    return this.repo.findByIdWithImages(product.id);
  }

  async findById(productId: string) {
    const product = await this.repo.findById(productId);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async findByIdWithImages(productId: string) {
    return await this.repo.findByIdWithImages(productId);
  }

  async findMany(filters: FindManyProductsArgs) {
    const where: Prisma.ProductWhereInput = {};

    if (filters.name) {
      where.name = { contains: filters.name, mode: 'insensitive' };
    }

    if (filters.description) {
      where.description = {
        contains: filters.description,
        mode: 'insensitive',
      };
    }

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.priceMin || filters.priceMax) {
      where.price = {};

      if (filters.priceMin) {
        where.price.gte = filters.priceMin;
      }

      if (filters.priceMax) {
        where.price.lte = filters.priceMax;
      }
    }

    return this.repo.findMany(where);
  }

  async getBestSellers(limit: number = 10, categoryId?: string) {
    const where: Prisma.ProductWhereInput = {};

    if (categoryId) {
      where.categoryId = categoryId;
    }

    return this.repo.findMany(where, { salesCount: 'desc' }, limit);
  }

  async getTopRated(limit: number = 10, categoryId?: string, minReviews: number = 5) {
    const where: Prisma.ProductWhereInput = {
      reviewCount: { gte: minReviews },
    };

    if (categoryId) {
      where.categoryId = categoryId;
    }

    return this.repo.findMany(where, { averageRating: 'desc' }, limit);
  }

  async getFeatured(limit: number = 10) {
    return this.repo.findMany({ isFeatured: true }, undefined, limit);
  }

  async update(productId: string, data: UpdateProductDto) {
    const { images, ...productData } = data;

    if (productData?.name) {
      const baseSlug = await createSlugFromName(productData.name);
      let slug = baseSlug;
      let counter = 1;

      while (await this.repo.findBySlug(slug)) {
        slug = `${baseSlug}-${counter++}`;
      }

      await this.repo.update(productId, { ...productData, slug });
    }

    await this.repo.update(productId, productData);

    if (images?.length) {
      await this.handleUpdateImages(productId, images);
    }

    return this.repo.findByIdWithImages(productId);
  }

  async delete(productId: string) {
    return this.repo.delete(productId);
  }

  async addImages(productId: string, images: any[]) {
    const hasPrimary = images.some((img) => img.isPrimary);

    if (hasPrimary) {
      await this.repo.clearPrimary(productId);
    }

    await this.repo.addImages(productId, images);

    return this.repo.findImagesByProductId(productId);
  }

  async deleteImage(imageId: string) {
    return this.repo.deleteImage(imageId);
  }

  async setPrimaryImage(productId: string, imageId: string) {
    return this.repo.setPrimary(productId, imageId);
  }

  private async handleUpdateImages(productId: string, images: any[]) {
    for (const img of images) {
      if (img.isPrimary === true) {
        await this.repo.setPrimary(productId, img.id);
      } else {
        await this.repo.updateImage(img.id, img);
      }
    }
  }
}
