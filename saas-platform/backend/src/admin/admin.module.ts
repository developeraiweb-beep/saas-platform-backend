import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';

import { Order } from '../orders/order.entity';
import { Product } from '../product/product.entity';
import { User } from '../users/user.entity';
import { Website } from '../websites/entities/website.entity';

import { AuthModule } from '../auth/auth.module'; // Import AuthModule for guards

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, Product, User, Website]),
    AuthModule, // ensure guards can be resolved
  ],
  controllers: [AdminController],
})
export class AdminModule {}