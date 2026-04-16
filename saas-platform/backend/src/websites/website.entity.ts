import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Website {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  // Decimal stored as string to preserve precision
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price!: string;

  @Column({ nullable: true })
  features?: string;

  @Column({ default: true })
  isTemplate!: boolean;

  // Unique subdomain
  @Index({ unique: true })
  @Column({ unique: true })
  subdomain!: string;

  // Website category
  @Index()
  @Column({ nullable: true })
  category?: string;

  // Marketplace availability
  @Index()
  @Column({ default: true })
  isAvailable!: boolean;

  // Admin controls visibility
  @Column({ default: false })
  isPublished!: boolean;

  // Website pages stored as JSON
  @Column({ type: 'json', nullable: true })
  pages?: Record<string, any>;

  // Description column
  @Column({ type: 'text', nullable: false, default: '' })
  description!: string;

  // Template name
  @Column({ type: 'varchar', nullable: true, default: '' })
  templateName!: string;

  // ✅ NEW: HTML template content (for iframe preview)
  @Column({ type: 'text', nullable: true })
  htmlContent?: string;

  // Ownership relation
  @ManyToOne(() => User, (user) => user.websites, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'ownerId' })
  owner?: User;

  // Foreign key column
  @Column({ nullable: true })
  ownerId?: number;

  // Automatic timestamps
  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}