import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

import { Order } from '../orders/order.entity';
import { Product } from '../product/product.entity';
import { User } from '../users/user.entity';
import { Website } from '../websites/entities/website.entity';

// DTO for creating a website template
export interface CreateTemplateDto {
  category: string;
  templateName: string;
  price: number;
  description: string;
}

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(Website)
    private readonly websiteRepo: Repository<Website>,
  ) {}

  // TOTAL REVENUE
  @Get('revenue')
  async getRevenue() {
    const orders = await this.orderRepo.find({
      where: { paymentStatus: 'paid' },
      relations: ['product'],
    });

    const revenue = orders.reduce((sum, order) => sum + order.product.price, 0);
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

  // ADMIN CREATE WEBSITE TEMPLATE
  @Post('templates')
  async createTemplate(@Body() body: CreateTemplateDto) {
    const template = this.websiteRepo.create({
      category: body.category,
      templateName: body.templateName,
      price: body.price,
      description: body.description,
    });

    return this.websiteRepo.save(template);
  }

  // -----------------------
  // SAAS METRICS
  // -----------------------
  @Get('metrics')
  async getMetrics() {
    const orders = await this.orderRepo.find({
      where: { paymentStatus: 'paid' },
      relations: ['product'],
    });

    const revenue = orders.reduce((sum, o) => sum + o.product.price, 0);
    const arr = revenue * 12; // Annual Recurring Revenue
    const activeSubscriptions = await this.userRepo.count(); // or filter isSubscribed if added
    const productsCount = await this.productRepo.count();
    const usersCount = await this.userRepo.count();
    const churnRate = 2.3; // placeholder
    const conversionRate = 8.4; // placeholder

    // Revenue per month
    const revenueByMonthMap: Record<string, number> = {};
    orders.forEach(order => {
      const month = order.createdAt
        ? order.createdAt.toLocaleString('default', { month: 'short' })
        : 'Unknown';
      revenueByMonthMap[month] = (revenueByMonthMap[month] || 0) + order.product.price;
    });

    const revenueByMonth = Object.keys(revenueByMonthMap).map(month => ({
      name: month,
      revenue: revenueByMonthMap[month],
    }));

    return {
      revenue,
      arr,
      churnRate,
      activeSubscriptions,
      conversionRate,
      productsCount,
      usersCount,
      revenueByMonth,
    };
  }
}