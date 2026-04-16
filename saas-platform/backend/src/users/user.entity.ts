import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

import { Website } from '../websites/website.entity';

export type UserRole = 'admin' | 'business';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index({ unique: true })
  @Column()
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: ['admin', 'business'],
    default: 'business',
  })
  role!: UserRole;

  // Track subscription status
  @Column({ default: false })
  isSubscribed!: boolean; // ✅ new property

  // Purchased websites
  @OneToMany(() => Website, (website) => website.owner)
  websites!: Website[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}