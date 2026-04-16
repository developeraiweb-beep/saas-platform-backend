import { Controller, Post, Body, Get } from "@nestjs/common";
import { BillingService } from "./billing.service";

@Controller("billing")
export class BillingController {
  constructor(private billing: BillingService) {}

  @Post("subscribe")
  subscribe(
    @Body()
    body: {
      userId: number;
      planId: number;
      cycle: "monthly" | "yearly";
    },
  ) {
    return this.billing.subscribe(body);
  }

  @Get("plans")
  plans() {
    return this.billing.getPlans();
  }
}