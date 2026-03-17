import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';
import { Order } from '../orders/order.entity';
import { Product } from '../product/product.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, Product, User]),
  ],
  controllers: [AdminController],
})
export class AdminModule {}