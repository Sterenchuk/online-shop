import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  UsePipes,
  ValidationPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { PaymentMethodService } from './payment-method.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import { AddPaymentMethodDto } from './dto/add-payment-method.dto';
import type { IResponse } from 'src/common/interfaces/general.response';

@ApiTags('payment-methods')
@UseGuards(JwtAuthGuard)
@Controller('payment-methods')
export class PaymentMethodController {
  constructor(private readonly service: PaymentMethodService) {}

  @Get()
  @ApiOperation({ summary: 'Get all payment methods for current user' })
  async getPaymentMethods(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
  ): Promise<IResponse<any>> {
    const methods = await this.service.getUserPaymentMethods(userId);
    return { data: methods, success: true };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get payment method by ID' })
  @ApiParam({ name: 'id', description: 'UUID of the payment method' })
  async getPaymentMethod(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) methodId: string,
  ): Promise<IResponse<any>> {
    const method = await this.service.getPaymentMethodById(methodId, userId);
    return { data: method, success: true };
  }

  @Post()
  @ApiOperation({ summary: 'Add new payment method' })
  @ApiBody({ type: AddPaymentMethodDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async add(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Body() dto: AddPaymentMethodDto,
  ): Promise<IResponse<any>> {
    const method = await this.service.addPaymentMethod(
      userId,
      dto.stripePaymentMethodId,
      dto.isDefault || false,
    );
    return { data: method, success: true, message: 'Payment method added successfully' };
  }

  @Put(':id/default')
  @ApiOperation({ summary: 'Set payment method as default' })
  @ApiParam({ name: 'id', description: 'UUID of the payment method' })
  async setDefault(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) methodId: string,
  ): Promise<IResponse<any>> {
    const method = await this.service.setDefault(methodId, userId);
    return { data: method, success: true, message: 'Default payment method updated' };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete payment method' })
  @ApiParam({ name: 'id', description: 'UUID of the payment method' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) methodId: string,
  ): Promise<IResponse<null>> {
    await this.service.delete(methodId, userId);
    return { data: null, success: true, message: 'Payment method deleted successfully' };
  }
}
