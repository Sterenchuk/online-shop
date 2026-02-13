import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { DatabaseModule } from 'src/database/database.module';
import { ProductImagesModule } from 'src/product-images/product-images.module';
import { ProductsRepository } from './prodacts.repository';

@Module({
  imports: [DatabaseModule, ProductImagesModule],
  providers: [ProductsService, ProductsRepository],
  controllers: [ProductsController],
})
export class ProductsModule {}
