import "dotenv/config";

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

async function main() {
  await prisma.product.updateMany({
    where: { name: "Fresh Spinach" },
    data: {
      image: "/images/products/spinach.JPG",
      price: 50,
    },
  });

  await prisma.product.updateMany({
    where: { name: "Fresh Tomatoes" },
    data: {
      image: "/images/products/tomatoes.JPG",
      price: 80,
    },
  });

  await prisma.product.updateMany({
    where: { name: "Fresh Broccoli" },
    data: {
      image: "/images/products/brocolli.JPG",
      price: 150,
    },
  });

  await prisma.product.updateMany({
    where: { name: "Fresh Cucumbers" },
    data: {
      image: "/images/products/cucumber.JPG",
      price: 40,
    },
  });

  console.log("✅ Product images updated!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });