import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UsePipes,
  ValidationPipe,
  UseGuards,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';

import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FindManyProductsDto } from './dto/find-many-products.dto';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import type { IResponse } from 'src/common/interfaces/general.response';
import { CreateProductImageDto } from 'src/products/dto/create-product-image.dto';

@ApiTags('products')
@UseGuards(JwtAuthGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Get many products' })
  async getMany(@Query() dto: FindManyProductsDto): Promise<IResponse<any>> {
    const products = await this.productsService.findMany({
      ...dto,
      sortBy: dto.sortBy || 'salesCount',
      sortOrder: dto.sortOrder || 'desc',
      minSalesCount: dto.minSalesCount || 0,
      minRating: dto.minRating || 0,
    });

    return { data: products, success: true };
  }

  @Get('best-sellers')
  @ApiOperation({ summary: 'Get best selling products' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'categoryId', required: false, type: String })
  async getBestSellers(
    @Query('limit') limit?: number,
    @Query('categoryId') categoryId?: string,
  ): Promise<IResponse<any>> {
    const products = await this.productsService.getBestSellers(limit || 10, categoryId);
    return { data: products, success: true };
  }

  @Get('top-rated')
  @ApiOperation({ summary: 'Get top rated products' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'categoryId', required: false, type: String })
  @ApiQuery({ name: 'minReviews', required: false, type: Number })
  async getTopRated(
    @Query('limit') limit?: number,
    @Query('categoryId') categoryId?: string,
    @Query('minReviews') minReviews?: number,
  ): Promise<IResponse<any>> {
    const products = await this.productsService.getTopRated(
      limit || 10,
      categoryId,
      minReviews || 5,
    );
    return { data: products, success: true };
  }

  @Get('featured')
  @ApiOperation({ summary: 'Get featured products' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getFeatured(@Query('limit') limit?: number): Promise<IResponse<any>> {
    const products = await this.productsService.getFeatured(limit || 10);
    return { data: products, success: true };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'id', description: 'UUID of the product' })
  async getById(@Param('id', UUIDValidationPipe) productId: string): Promise<IResponse<any>> {
    const product = await this.productsService.findById(productId);
    return { data: product, success: true };
  }

  @Get(':id/images')
  @ApiOperation({ summary: 'Get product by ID with images' })
  @ApiParam({ name: 'id', description: 'UUID of the product' })
  async getByIdWithImages(
    @Param('id', UUIDValidationPipe) productId: string,
  ): Promise<IResponse<any>> {
    const product = await this.productsService.findByIdWithImages(productId);
    return { data: product, success: true };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiBody({ type: CreateProductDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(@Body() dto: CreateProductDto): Promise<IResponse<any>> {
    const product = await this.productsService.create(dto);
    return { data: product, success: true, message: 'Product created successfully' };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a product' })
  @ApiParam({ name: 'id', description: 'UUID of the product' })
  @ApiBody({ type: UpdateProductDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async update(
    @Param('id', UUIDValidationPipe) productId: string,
    @Body() dto: UpdateProductDto,
  ): Promise<IResponse<any>> {
    const product = await this.productsService.update(productId, dto);
    return { data: product, success: true, message: 'Product updated successfully' };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product' })
  @ApiParam({ name: 'id', description: 'UUID of the product' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', UUIDValidationPipe) productId: string): Promise<IResponse<any>> {
    await this.productsService.delete(productId);
    return { data: null, success: true, message: 'Product deleted successfully' };
  }

  @Post(':id/images')
  @ApiOperation({ summary: 'Add images to product' })
  @ApiParam({ name: 'id', description: 'UUID of the product' })
  @ApiBody({ type: [CreateProductImageDto] })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async addImages(
    @Param('id', UUIDValidationPipe) productId: string,
    @Body() dto: CreateProductImageDto[],
  ): Promise<IResponse<any>> {
    const images = await this.productsService.addImages(productId, dto);
    return { data: images, success: true, message: 'Images added successfully' };
  }

  @Delete('images/:imageId')
  @ApiOperation({ summary: 'Delete product image' })
  @ApiParam({ name: 'imageId', description: 'UUID of the image' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteImage(
    @Param('imageId', UUIDValidationPipe) imageId: string,
  ): Promise<IResponse<any>> {
    await this.productsService.deleteImage(imageId);
    return { data: null, success: true, message: 'Image deleted successfully' };
  }
}
