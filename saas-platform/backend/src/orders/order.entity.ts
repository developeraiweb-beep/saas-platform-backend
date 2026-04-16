import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

import { User } from '../users/user.entity';
import { Product } from '../product/product.entity';

export type PaymentStatus = 'pending' | 'paid' | 'failed';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn()
  user!: User;

  @ManyToOne(() => Product, { eager: true })
  @JoinColumn()
  product!: Product;

  @Column({ type: 'varchar', default: 'pending' })
  paymentStatus!: PaymentStatus;

  @Column({ type: 'varchar', nullable: true })
  mpesaTransactionId!: string | null;

  // Timestamps
  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}