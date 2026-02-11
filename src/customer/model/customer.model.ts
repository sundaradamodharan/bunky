import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CustomerController } from '../controller/customer.controller';
import { CustomerService } from '../service/customer.service';

import {
  Customer,
  CustomerSchema,
} from '../schema/customer.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Customer.name,
        schema: CustomerSchema,
      },
    ]),
  ],

  controllers: [CustomerController],
  providers: [CustomerService],
})
export class CustomerModule {}
