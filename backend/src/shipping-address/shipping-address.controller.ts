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
import { ShippingAddressService } from './shipping-address.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UUIDValidationPipe } from 'src/common/pipes/uuid-validation.pipe';
import { CreateShippingAddressDto } from './dto/create-shipping-address.dto';
import { UpdateShippingAddressDto } from './dto/update-shipping-address.dto';
import type { IResponse } from 'src/common/interfaces/general.response';

@ApiTags('shipping-addresses')
@UseGuards(JwtAuthGuard)
@Controller('shipping-addresses')
export class ShippingAddressController {
  constructor(private readonly service: ShippingAddressService) {}

  @Get()
  @ApiOperation({ summary: 'Get all shipping addresses for current user' })
  async getAddresses(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
  ): Promise<IResponse<any>> {
    const addresses = await this.service.getUserAddresses(userId);
    return { data: addresses, success: true };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get shipping address by ID' })
  @ApiParam({ name: 'id', description: 'UUID of the address' })
  async getAddress(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) addressId: string,
  ): Promise<IResponse<any>> {
    const address = await this.service.getAddressById(addressId, userId);
    return { data: address, success: true };
  }

  @Post()
  @ApiOperation({ summary: 'Create new shipping address' })
  @ApiBody({ type: CreateShippingAddressDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Body() dto: CreateShippingAddressDto,
  ): Promise<IResponse<any>> {
    const address = await this.service.create(userId, dto);
    return { data: address, success: true, message: 'Address created successfully' };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update shipping address' })
  @ApiParam({ name: 'id', description: 'UUID of the address' })
  @ApiBody({ type: UpdateShippingAddressDto })
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async update(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) addressId: string,
    @Body() dto: UpdateShippingAddressDto,
  ): Promise<IResponse<any>> {
    const address = await this.service.update(addressId, userId, dto);
    return { data: address, success: true, message: 'Address updated successfully' };
  }

  @Put(':id/default')
  @ApiOperation({ summary: 'Set address as default' })
  @ApiParam({ name: 'id', description: 'UUID of the address' })
  async setDefault(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) addressId: string,
  ): Promise<IResponse<any>> {
    const address = await this.service.setDefault(addressId, userId);
    return { data: address, success: true, message: 'Default address updated' };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete shipping address' })
  @ApiParam({ name: 'id', description: 'UUID of the address' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @CurrentUser('id', UUIDValidationPipe) userId: string,
    @Param('id', UUIDValidationPipe) addressId: string,
  ): Promise<IResponse<null>> {
    await this.service.delete(addressId, userId);
    return { data: null, success: true, message: 'Address deleted successfully' };
  }
}
