import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity()
export class Domain {

  @PrimaryGeneratedColumn()
  id!: number;

  @Index({ unique: true })
  @Column({ unique: true })
  name!: string;

  // Use decimal string for price safety
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: string;

  @Column({ default: true })
  available!: boolean;

  @Column({ nullable: true })
  ownerId?: number;

  // Indicates if the domain has been purchased
  @Column({ default: false })
  isAssigned!: boolean;

}