import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { DatabaseModule } from 'src/database/database.module';
import { CartRepository } from './cart.repository';

@Module({
  imports: [DatabaseModule],
  providers: [CartService, CartRepository],
  controllers: [CartController],
})
export class CartModule {}
