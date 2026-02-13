import { Module } from '@nestjs/common';
import { ProductImagesService } from './product-images.service';
import { ProductImagesRepository } from './product-images.repository';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [ProductImagesService, ProductImagesRepository],
  exports: [ProductImagesService],
})
export class ProductImagesModule {}
