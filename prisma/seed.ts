import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.notificationLog.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.reminderSetting.deleteMany();

  // Seed subscriptions
  await prisma.subscription.createMany({
    data: [
      {
        name: "iCloud+",
        description: "2TB Storage Family",
        billingDate: 15,
        amount: 9.99,
        currency: "USD",
        category: "Cloud Storage",
        icon: "☁️",
        color: "#3b82f6",
        isActive: true,
        aggressiveMode: true,
      },
      {
        name: "Spotify Duo",
        description: "Duo Subscription",
        billingDate: 20,
        amount: 14.99,
        currency: "USD",
        category: "Music",
        icon: "🎵",
        color: "#22c55e",
        isActive: true,
        aggressiveMode: false,
      },
      {
        name: "Spotify Premium",
        description: "GF's Premium Plan",
        billingDate: 20,
        amount: 9.99,
        currency: "USD",
        category: "Music",
        icon: "🎵",
        color: "#22c55e",
        isActive: true,
        aggressiveMode: false,
      },
      {
        name: "YouTube Music",
        description: "Music Premium",
        billingDate: 8,
        amount: 10.99,
        currency: "USD",
        category: "Music",
        icon: "▶️",
        color: "#ef4444",
        isActive: true,
        aggressiveMode: false,
      },
      {
        name: "Netflix",
        description: "Premium 4K Plan",
        billingDate: 12,
        amount: 19.99,
        currency: "USD",
        category: "Entertainment",
        icon: "🎬",
        color: "#ef4444",
        isActive: true,
        aggressiveMode: true,
      },
      {
        name: "Google One",
        description: "Storage Plan",
        billingDate: 25,
        amount: 2.99,
        currency: "USD",
        category: "Cloud Storage",
        icon: "🔵",
        color: "#3b82f6",
        isActive: true,
        aggressiveMode: false,
      },
    ],
  });

  // Seed default reminder setting
  await prisma.reminderSetting.create({
    data: {
      channels: JSON.stringify(["whatsapp", "push"]),
      standardCadence: JSON.stringify([3, 1]),
      whatsappNumber: "",
    },
  });

  console.log("✅ SubPay database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
