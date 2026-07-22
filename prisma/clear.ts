import "dotenv/config";

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

async function main() {
  await prisma.product.deleteMany();

  console.log("✅ All products deleted.");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });