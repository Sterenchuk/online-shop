import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Put,
  Delete,
  Param,
  UsePipes,
  ValidationPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import type { IResponse } from 'src/common/interfaces/general.response';

@ApiTags('cart')
@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new cart for the current user' })
  async createCart(@CurrentUser('id', UUIDValidationPipe) userId: string): Promise<IResponse<any>> {
    const cart = await this.cartService.getOrCreateCart(userId);
    return { data: cart, success: true, message: 'Cart created successfully' };
  }

  @Get()
  @ApiOperation({ summary: 'Get current user cart with items' })
  async getCart(@CurrentUser('id', UUIDValidationPipe) userId: string): Promise<IResponse<any>> {
    const cart = await this.cartService.getCart(userId);
    return { data: cart, success: true };
  }

  @Get('items')
  @ApiOperation({ summary: 'Get all items in current user cart' })
  async getAllItems(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
  ): Promise<IResponse<any[]>> {
    const items = await this.cartService.getAllItems(userId);
    return { data: items, success: true };
  }

  @Post('items')
  @ApiOperation({ summary: 'Add item to cart' })
  @ApiBody({ type: AddItemDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async addItem(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Body() dto: AddItemDto,
  ): Promise<IResponse<any>> {
    const item = await this.cartService.addItem(userId, dto.productId, dto.quantity);
    return { data: item, success: true, message: 'Item added to cart' };
  }

  @Put('items/:itemId')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiParam({ name: 'itemId', description: 'UUID of the cart item' })
  @ApiBody({ type: UpdateItemDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async updateItem(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('itemId', UUIDValidationPipe) itemId: string,
    @Body() dto: UpdateItemDto,
  ): Promise<IResponse<any>> {
    const item = await this.cartService.updateItem(itemId, dto.quantityChange);
    return { data: item, success: true, message: 'Cart item updated' };
  }

  @Delete('items/:itemId')
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiParam({ name: 'itemId', description: 'UUID of the cart item' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeItem(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('itemId', UUIDValidationPipe) itemId: string,
  ): Promise<IResponse<null>> {
    await this.cartService.removeItem(itemId);
    return { data: null, success: true, message: 'Cart item removed' };
  }

  @Delete()
  @ApiOperation({ summary: 'Clear entire cart for current user' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async clearCart(@CurrentUser('id', UUIDValidationPipe) userId: string): Promise<IResponse<null>> {
    await this.cartService.clearCart(userId);
    return { data: null, success: true, message: 'Cart cleared' };
  }
}
