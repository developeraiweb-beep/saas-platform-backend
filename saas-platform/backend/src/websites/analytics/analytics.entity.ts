import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity()
export class Analytics {

  @PrimaryGeneratedColumn()
  id!: number;

  @Index()
  @Column()
  websiteId!: number;

  @Column()
  page!: string;

  @Column({ nullable: true })
  referrer?: string;

  @Column({ nullable: true })
  device?: string;

  @Index()
  @Column()
  visitorId!: string;

  @CreateDateColumn()
  createdAt!: Date;

}