import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './prodacts.repository';
import { ProductImagesService } from 'src/product-images/product-images.service';
import { CreateProductDto } from './dto/create-product.dto';
import { createSlugFromName } from 'src/common/helpers/slug';
import { FindManyProductsArgs } from 'src/products/types/find-many-prodacts.type';
import { Prisma, ProductImage } from '@prisma/client';
import { UpdateProductInput } from './types/update-product.type';
import { ProductImageInput } from 'src/product-images/types/product-image.type';
import { CreateProductImage } from 'src/product-images/types/cretate-product-image.type';

@Injectable()
export class ProductsService {
  constructor(
    private repo: ProductsRepository,
    private imageService: ProductImagesService,
  ) {}

  async create(data: CreateProductDto) {
    //AddRewies
    const { images, categoryId, ...productData } = data;
    const baseSlug = await createSlugFromName(productData.name);
    let slug = baseSlug;
    let i = 1;

    while (await this.repo.findBySlug(slug)) {
      slug = `${baseSlug}-${i++}`;
    }

    const product = await this.repo.create(categoryId, { ...productData, slug });

    if (images?.length) {
      await this.imageService.addMany(product.id, images);
    }

    return this.findByIdWithImages(product.id);
  }

  async findById(productId: string) {
    return await this.repo.findByIdWithImages(productId);
  }

  async findByIdWithImages(productId: string) {
    return await this.repo.findByIdWithImages(productId);
  }

  async findMany(filters: FindManyProductsArgs) {
    let where: Prisma.ProductWhereInput = {};
    if (filters.name) where.name = { contains: filters.name, mode: 'insensitive' };

    if (filters.description)
      where.description = { contains: filters.description, mode: 'insensitive' };

    if (filters.categoryId) where.categoryId = filters.categoryId;

    if (filters.priceMin || filters.priceMax) {
      where.price = {};
      if (filters.priceMin) where.price.gte = filters.priceMin;
      if (filters.priceMax) where.price.lte = filters.priceMax;
    }
    return await this.repo.findMany(where);
  }
  a;
  async update(productId: string, data: UpdateProductInput) {
    const { images, ...productData } = data;

    const productUpdated = await this.repo.update(productId, productData);

    if (images?.length) {
      await this.imageService.updateMany(productUpdated.id, images);
    }

    return this.repo.findByIdWithImages(productUpdated.id);
  }

  async delete(productId: string) {
    return await this.repo.delete(productId);
  }

  async addImages(productId: string, images: CreateProductImage[]) {
    return await this.imageService.addMany(productId, images);
  }

  async deleteImage(imageId: string) {
    return await this.imageService.remove(imageId);
  }
}
