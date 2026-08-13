import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log("🌱 Seeding database...");

  const existing = await prisma.adminUser.findUnique({
    where: { email: "admin@bgvm2027.com" },
  });

  if (!existing) {
    const passwordHash = await bcrypt.hash("Admin@BGM2027!", 12);
    await prisma.adminUser.create({
      data: {
        email: "admin@bgvm2027.com",
        passwordHash,
        name: "BGVM Admin",
        role: "admin",
      },
    });
    console.log("✅ Admin user created");
    console.log("   Email: admin@bgvm2027.com");
    console.log("   Password: Admin@BGM2027!");
    console.log("   ⚠️  CHANGE THIS PASSWORD IMMEDIATELY AFTER FIRST LOGIN");
  } else {
    console.log("ℹ️  Admin user already exists, skipping...");
  }

  console.log("✅ Seed complete");
}

main()
  .catch((e: unknown) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
