import { Injectable } from '@nestjs/common';
import { Repository, DataSource } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { Product } from '../product/product.entity';
import { User } from '../users/user.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepo: Repository<Order>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    private readonly dataSource: DataSource,
  ) {}

  async createOrder(user: User, product: Product) {
    const order = this.ordersRepo.create({
      user,
      product,
      paymentStatus: 'pending',
    });

    return this.ordersRepo.save(order);
  }

  async handleMpesaCallback(
    orderId: number,
    resultCode: number,
    transactionId?: string,
  ) {
    await this.dataSource.transaction(async (manager) => {
      const order = await manager.findOne(Order, {
        where: { id: orderId },
        relations: ['product', 'user'],
      });

      if (!order) return;

      // Prevent duplicate processing
      if (order.paymentStatus === 'paid') return;

      if (resultCode === 0) {
        order.paymentStatus = 'paid';
        order.mpesaTransactionId = transactionId ?? null;

        order.product.owner = order.user;
        order.product.isAssigned = true;

        await manager.save(Product, order.product);
      } else {
        order.paymentStatus = 'failed';
      }

      await manager.save(Order, order);
    });
  }
}