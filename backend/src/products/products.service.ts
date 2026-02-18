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
    const slug = await this.generateUniqueSlug(productData.name);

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
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async findByIdWithImages(productId: string) {
    return this.repo.findByIdWithImages(productId);
  }

  async findMany(filters: FindManyProductsArgs & { limit?: number; offset?: number }) {
    const where: Prisma.ProductWhereInput = {};

    if (filters.name) where.name = { contains: filters.name, mode: 'insensitive' };
    if (filters.description)
      where.description = { contains: filters.description, mode: 'insensitive' };
    if (filters.categoryId) where.categoryId = filters.categoryId;

    if (filters.priceMin || filters.priceMax) {
      where.price = {};
      if (filters.priceMin) where.price.gte = filters.priceMin;
      if (filters.priceMax) where.price.lte = filters.priceMax;
    }
    console.log(filters.priceMax);
    if (filters.minSalesCount) where.salesCount = { gte: filters.minSalesCount };
    if (filters.minRating) where.averageRating = { gte: filters.minRating };

    const orderBy: Prisma.ProductOrderByWithRelationInput = {};
    if (filters.sortBy) orderBy[filters.sortBy] = filters.sortOrder || 'desc';

    return this.repo.findMany(where, {
      orderBy,
      take: filters.limit || 50,
      skip: filters.offset || 0,
    });
  }

  async getBestSellers(limit: number = 10, categoryId?: string) {
    const where: Prisma.ProductWhereInput = categoryId ? { categoryId } : {};
    return this.repo.findMany(where, { orderBy: { salesCount: 'desc' }, take: limit });
  }

  async getTopRated(limit: number = 10, categoryId?: string, minReviews: number = 5) {
    const where: Prisma.ProductWhereInput = { reviewCount: { gte: minReviews } };
    if (categoryId) where.categoryId = categoryId;

    return this.repo.findMany(where, { orderBy: { averageRating: 'desc' }, take: limit });
  }

  async getFeatured(limit: number = 10) {
    return this.repo.findMany({ isFeatured: true }, { take: limit });
  }

  async update(productId: string, data: UpdateProductDto) {
    const { images, ...productData } = data;

    if (productData?.name) {
      const slug = await this.generateUniqueSlug(productData.name, productId);
      await this.repo.update(productId, { ...productData, slug });
    } else if (Object.keys(productData).length) {
      await this.repo.update(productId, productData);
    }

    if (images?.length) {
      await this.handleUpdateImages(productId, images);
    }

    return this.repo.findByIdWithImages(productId);
  }

  async delete(productId: string) {
    return this.repo.delete(productId);
  }

  async addImages(productId: string, images: any[]) {
    if (images.some((img) => img.isPrimary)) {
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
      if (img.isPrimary) {
        await this.repo.setPrimary(productId, img.id);
      } else {
        await this.repo.updateImage(img.id, img);
      }
    }
  }

  private async generateUniqueSlug(name: string, excludeId?: string) {
    let baseSlug = await createSlugFromName(name);
    let slug = baseSlug;
    let counter = 1;

    while (await this.repo.findBySlug(slug, excludeId)) {
      slug = `${baseSlug}-${counter++}`;
    }

    return slug;
  }

  private buildWhere(filters: FindManyProductsArgs): Prisma.ProductWhereInput {
    const where: Prisma.ProductWhereInput = {};

    if (filters.name) where.name = { contains: filters.name, mode: 'insensitive' };
    if (filters.description)
      where.description = { contains: filters.description, mode: 'insensitive' };
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.priceMin || filters.priceMax) {
      where.price = {};
      if (filters.priceMin) where.price.gte = filters.priceMin;
      if (filters.priceMax) where.price.lte = filters.priceMax;
    }

    return where;
  }
}
