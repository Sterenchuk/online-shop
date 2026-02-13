import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductImagesRepository } from './product-images.repository';
import { CreateProductImage } from './types/cretate-product-image.type';
import { UpdateProductImage } from './types/update-product-image.type';
import { UpdateManyProductImage } from './types/update-many-product-image.type';

@Injectable()
export class ProductImagesService {
  constructor(private readonly repo: ProductImagesRepository) {}

  async addMany(productId: string, images: CreateProductImage[]) {
    const hasPrimary = images.some((img) => img.isPrimary === true);

    if (hasPrimary) {
      await this.repo.clearPrimary(productId);
    }

    return this.repo.createMany(productId, images);
  }

  async getByProduct(productId: string) {
    return this.repo.findManyByProductId(productId);
  }

  async getOne(id: string) {
    const image = await this.repo.findById(id);
    if (!image) {
      throw new NotFoundException('Product image not found');
    }
    return image;
  }

  async update(id: string, data: UpdateProductImage) {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundException('Product image not found');
    }

    if (data.isPrimary === true) {
      await this.repo.setPrimary(existing.productId, id);
      return this.repo.findById(id);
    }

    return this.repo.update(id, data);
  }

  async updateMany(productId: string, images: UpdateManyProductImage[]) {
    await this.validateImagesForProduct(
      productId,
      images.map((i) => i.id),
    );

    return Promise.all(images.map((img) => this.repo.update(img.id, img)));
  }

  async remove(id: string) {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new NotFoundException('Product image not found');
    }

    return this.repo.delete(id);
  }

  async setPrimary(productId: string, imageId: string) {
    return this.repo.setPrimary(productId, imageId);
  }

  private async validateImagesForProduct(productId: string, imageIds: string[]) {
    const existing = await this.repo.findManyByIds(imageIds);

    const invalidIds = existing.filter((img) => img.productId !== productId).map((img) => img.id);

    if (invalidIds.length > 0 || existing.length !== imageIds.length) {
      throw new Error(`Invalid image IDs: ${invalidIds.join(', ')}`);
    }

    return existing;
  }
}
