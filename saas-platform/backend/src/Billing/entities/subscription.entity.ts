import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { User } from "../../users/user.entity";
import { Plan } from "./plan.entity";

export type BillingCycle = "monthly" | "yearly";

@Entity("subscriptions")
export class Subscription {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User)
  user!: User;

  @ManyToOne(() => Plan)
  plan!: Plan;

  @Column()
  billingCycle!: BillingCycle;

  @Column({
    default: "active",
  })
  status!: "active" | "canceled" | "trial";

  @CreateDateColumn()
  startedAt!: Date;

  @Column()
  expiresAt!: Date;
}