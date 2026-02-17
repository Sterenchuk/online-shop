import { Module } from '@nestjs/common';
import { PaymentMethodService } from './payment-method.service';
import { PaymentMethodController } from './payment-method.controller';
import { DatabaseModule } from 'src/database/database.module';
import { StripeModule } from 'src/stripe/stripe.module';
import { PaymentMethodRepository } from './payment-method.repository';

@Module({
  imports: [DatabaseModule, StripeModule],
  providers: [PaymentMethodService, PaymentMethodRepository],
  controllers: [PaymentMethodController],
})
export class PaymentModule {}
