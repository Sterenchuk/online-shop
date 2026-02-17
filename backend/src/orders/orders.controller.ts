import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Put,
  Param,
  Req,
  Res,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import { CheckoutOrderDto } from './dto/checkout-order.dto';
import { UpdateShippingDto } from './dto/update-shipping.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import type { IResponse } from 'src/common/interfaces/general.response';
import type { Request } from 'express';

@ApiTags('orders')
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('checkout')
  @ApiOperation({ summary: 'Checkout cart and create a new order' })
  @ApiBody({ type: CheckoutOrderDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async checkout(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Body() dto: CheckoutOrderDto,
  ): Promise<IResponse<any>> {
    const order = await this.ordersService.checkout(userId, dto);
    return { data: order, success: true, message: 'Order created successfully' };
  }

  @Post(':orderId/pay')
  @ApiOperation({ summary: 'Create payment intent for an order' })
  @ApiParam({ name: 'orderId', description: 'UUID of the order' })
  async payOrder(@Param('orderId', UUIDValidationPipe) orderId: string): Promise<IResponse<any>> {
    const payment = await this.ordersService.createPaymentIntent(orderId);
    return {
      data: payment,
      success: true,
      message: 'Payment intent created. Use client_secret to complete payment.',
    };
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Stripe webhook endpoint' })
  async stripeWebhook(@Req() req: Request): Promise<IResponse<null>> {
    const sig = req.headers['stripe-signature'] as string;
    await this.ordersService.handleStripeWebhook(req.body, sig);
    return { data: null, success: true };
  }

  @Get()
  @ApiOperation({ summary: 'Get all orders for current user' })
  async getUserOrders(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
  ): Promise<IResponse<any>> {
    const orders = await this.ordersService.getUserOrders(userId);
    return { data: orders, success: true };
  }

  @Get(':orderId')
  @ApiOperation({ summary: 'Get order details' })
  @ApiParam({ name: 'orderId', description: 'UUID of the order' })
  async getUserOrderDetails(
    @Param('orderId', UUIDValidationPipe) orderId: string,
  ): Promise<IResponse<any>> {
    const order = await this.ordersService.getUserOrderDetails(orderId);
    return { data: order, success: true };
  }

  @Put(':orderId/cancel')
  @ApiOperation({ summary: 'Cancel an order (only pending orders)' })
  @ApiParam({ name: 'orderId', description: 'UUID of the order' })
  async cancelOrder(
    @Param('orderId', UUIDValidationPipe) orderId: string,
  ): Promise<IResponse<any>> {
    await this.ordersService.cancelOrder(orderId);
    return { data: null, success: true, message: 'Order cancelled successfully' };
  }

  @Put(':orderId/status')
  @ApiOperation({ summary: 'Update order status (admin only)' })
  @ApiParam({ name: 'orderId', description: 'UUID of the order' })
  @ApiBody({ type: UpdateOrderStatusDto })
  async updateOrderStatus(
    @Param('orderId', UUIDValidationPipe) orderId: string,
    @Body() dto: UpdateOrderStatusDto,
  ): Promise<IResponse<any>> {
    const order = await this.ordersService.updateOrderStatus(orderId, dto.newStatus);
    return { data: order, success: true, message: 'Order status updated' };
  }

  @Put(':orderId/shipping')
  @ApiOperation({ summary: 'Update shipping info (only for pending orders)' })
  @ApiParam({ name: 'orderId', description: 'UUID of the order' })
  @ApiBody({ type: UpdateShippingDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async updateShippingInfo(
    @Param('orderId', UUIDValidationPipe) orderId: string,
    @Body() dto: UpdateShippingDto,
  ): Promise<IResponse<any>> {
    const order = await this.ordersService.updateShippingInfo(orderId, dto);
    return { data: order, success: true, message: 'Shipping info updated' };
  }
}
