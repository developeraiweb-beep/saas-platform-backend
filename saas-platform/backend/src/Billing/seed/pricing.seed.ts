import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.plan.createMany({
    data: [
      {
        id: "starter",
        name: "Starter",
        priceMonthly: 9,
        priceYearly: 90,
        currency: "USD",
        websites: 1,
        customDomain: false,
        ecommerce: false,
        analytics: false,
        prioritySupport: false,
        isCustom: false,
      },
      {
        id: "pro",
        name: "Pro Business",
        priceMonthly: 16,
        priceYearly: 160,
        currency: "USD",
        websites: 5,
        customDomain: true,
        ecommerce: false,
        analytics: true,
        prioritySupport: false,
        isCustom: false,
      },
      {
        id: "ecommerce",
        name: "Ecommerce",
        priceMonthly: 52,
        priceYearly: 520,
        currency: "USD",
        websites: -1, // unlimited
        customDomain: true,
        ecommerce: true,
        analytics: true,
        prioritySupport: false,
        isCustom: false,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        priceMonthly: 0,
        priceYearly: 0,
        currency: "USD",
        websites: -1, // unlimited
        customDomain: true,
        ecommerce: true,
        analytics: true,
        prioritySupport: true,
        isCustom: true,
      },
    ],
    skipDuplicates: true, // prevents errors if seed runs multiple times
  });

  console.log("Website pricing seeded");
}

main()
  .catch((err) => {
    console.error("Seeding error:", err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });