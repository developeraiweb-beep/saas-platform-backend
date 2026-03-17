import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

import { Order } from '../orders/order.entity';
import { Product } from '../product/product.entity';
import { User } from '../users/user.entity';
import { Website } from '../websites/website.entity';

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {

  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,

    @InjectRepository(Product)
    private productRepo: Repository<Product>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Website)
    private websiteRepo: Repository<Website>,
  ) {}

  // TOTAL REVENUE
  @Get('revenue')
  async getRevenue() {

    const orders = await this.orderRepo.find({
      where: { paymentStatus: 'paid' },
      relations: ['product'],
    });

    const revenue = orders.reduce((sum, order) => {
      return sum + order.product.price;
    }, 0);

    return { revenue };
  }

  // TOTAL USERS
  @Get('users')
  async getUsers() {
    const count = await this.userRepo.count();
    return { users: count };
  }

  // TOTAL PRODUCTS
  @Get('products')
  async getProducts() {
    const count = await this.productRepo.count();
    return { products: count };
  }

  // ALL ORDERS
  @Get('orders')
  async getOrders() {
    return this.orderRepo.find({
      relations: ['user', 'product'],
    });
  }

  // ADMIN UPLOAD WEBSITE TEMPLATE
  @Post('templates')
  async createTemplate(@Body() body: any) {

    const template = this.websiteRepo.create({
      title: body.title,
      price: body.price,
      features: body.features,
      isTemplate: true,
    });

    return this.websiteRepo.save(template);
  }

}