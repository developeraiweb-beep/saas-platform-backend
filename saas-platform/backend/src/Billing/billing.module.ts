import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Plan } from "./entities/plan.entity";
import { Subscription } from "./entities/subscription.entity";

import { BillingService } from "./billing.service";
import { BillingController } from "./billing.controller";
import { BillingSeed } from "./billing.seed";

@Module({
  imports: [TypeOrmModule.forFeature([Plan, Subscription])],
  providers: [BillingService, BillingSeed],
  controllers: [BillingController],
  exports: [BillingService],
})
export class BillingModule {}