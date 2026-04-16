// src/websites/entities/website.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type SubscriptionTier = 'free' | 'basic' | 'premium';

@Entity()
export class Website {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string; // Required by DB and seeds

  @Column()
  category!: string;

  @Column()
  templateName!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: number; // SaaS purchase price

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ default: false })
  isTemplate!: boolean; // Tracks if this is a template

  @Column({ default: false })
  isPublished!: boolean; // Tracks if published

  @Column({ type: 'varchar', default: 'free' })
  subscriptionTier!: SubscriptionTier; // Free, Basic, Premium

  @Column({ nullable: true })
  subdomain?: string; // Pre-generated subdomain if needed

  @Column({ nullable: true })
  currency?: string; // Optional currency for purchase
}