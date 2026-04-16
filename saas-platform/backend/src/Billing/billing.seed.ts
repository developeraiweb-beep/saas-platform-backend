import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Plan } from "./entities/plan.entity";

@Injectable()
export class BillingSeed implements OnModuleInit {
  constructor(
    @InjectRepository(Plan)
    private planRepo: Repository<Plan>,
  ) {}

  async onModuleInit() {
    const count = await this.planRepo.count();

    if (count > 0) return;

    await this.planRepo.save([
      {
        name: "Starter",
        monthlyPrice: 9,
        yearlyPrice: 90,
        description: "Basic website builder plan",
      },
      {
        name: "Pro Business",
        monthlyPrice: 16,
        yearlyPrice: 160,
        description: "Business websites + custom domain",
      },
      {
        name: "Ecommerce",
        monthlyPrice: 52,
        yearlyPrice: 520,
        description: "Online store + payments + orders",
      },
      {
        name: "Enterprise",
        monthlyPrice: 0,
        yearlyPrice: 0,
        isEnterprise: true,
        description: "Custom enterprise solution",
      },
    ]);
    
    console.log("✅ Billing plans seeded");
  }
}