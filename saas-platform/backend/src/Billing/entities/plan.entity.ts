import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

export type BillingInterval = "monthly" | "yearly";

@Entity("plans")
export class Plan {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  // pricing
  @Column()
  monthlyPrice!: number;

  @Column()
  yearlyPrice!: number;

  // limits
  @Column({ default: 1 })
  maxProjects!: number;

  @Column({ default: 1 })
  maxUsers!: number;

  // enterprise flag
  @Column({ default: false })
  isEnterprise!: boolean;

  // optional description
  @Column({ nullable: true })
  description!: string;
}