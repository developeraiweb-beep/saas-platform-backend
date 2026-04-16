import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Subscription } from "./entities/subscription.entity";
import { Plan } from "./entities/plan.entity";

@Injectable()
export class BillingService {
  constructor(
    @InjectRepository(Subscription)
    private subRepo: Repository<Subscription>,

    @InjectRepository(Plan)
    private planRepo: Repository<Plan>,
  ) {}

  async subscribe(data: {
    userId: number;
    planId: number;
    cycle: "monthly" | "yearly";
  }) {
    const plan = await this.planRepo.findOne({
      where: { id: data.planId },
    });

    if (!plan) {
      throw new Error("Plan not found");
    }

    const start = new Date();
    const end = new Date();

    if (data.cycle === "monthly") {
      end.setMonth(end.getMonth() + 1);
    } else {
      end.setFullYear(end.getFullYear() + 1);
    }

    const sub = this.subRepo.create({
      user: { id: data.userId } as any,
      plan,
      billingCycle: data.cycle,
      startedAt: start,
      expiresAt: end,
      status: "active",
    });

    return this.subRepo.save(sub);
  }

  async getPlans() {
    return this.planRepo.find();
  }
}