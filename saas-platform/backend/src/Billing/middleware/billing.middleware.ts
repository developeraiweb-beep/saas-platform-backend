import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";

interface BillingRequest extends Request {
  user?: any;
  plan?: string;
  billingCycle?: string;
}

@Injectable()
export class BillingMiddleware implements NestMiddleware {
  use(req: BillingRequest, res: Response, next: NextFunction) {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const subscription = user.subscription;

    if (!subscription) {
      return res.status(402).json({
        message: "No active subscription",
      });
    }

    if (subscription.status !== "active") {
      return res.status(402).json({
        message: "Subscription inactive",
      });
    }

    const now = new Date();
    const expires = new Date(subscription.currentPeriodEnd);

    if (expires < now) {
      return res.status(402).json({
        message: "Subscription expired",
      });
    }

    req.plan = subscription.plan;
    req.billingCycle = subscription.billingCycle;

    next();
  }
}