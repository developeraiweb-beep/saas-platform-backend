import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from "@nestjs/common";

export interface PlanLimits {
  websites: number;
  customDomain: boolean;
  ecommerce: boolean;
  analytics: boolean;
  prioritySupport?: boolean;
  isCustom?: boolean;
}

declare module "express-serve-static-core" {
  interface Request {
    planLimits?: PlanLimits;
  }
}

@Injectable()
export class FeatureGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.subscription || !user.subscription.plan) {
      throw new ForbiddenException("No active subscription found");
    }

    const plan = user.subscription.plan.toLowerCase();

    const limits: Record<string, PlanLimits> = {
      starter: {
        websites: 1,
        customDomain: false,
        ecommerce: false,
        analytics: false,
        prioritySupport: false,
        isCustom: false,
      },
      pro: {
        websites: 5,
        customDomain: true,
        ecommerce: false,
        analytics: true,
        prioritySupport: false,
        isCustom: false,
      },
      ecommerce: {
        websites: Infinity,
        customDomain: true,
        ecommerce: true,
        analytics: true,
        prioritySupport: false,
        isCustom: false,
      },
      enterprise: {
        websites: Infinity,
        customDomain: true,
        ecommerce: true,
        analytics: true,
        prioritySupport: true,
        isCustom: true,
      },
    };

    if (!limits[plan]) {
      throw new ForbiddenException("Invalid subscription plan");
    }

    request.planLimits = limits[plan];

    return true;
  }
}