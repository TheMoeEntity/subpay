"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

// Get all subscriptions
export async function getSubscriptions() {
  return await prisma.subscription.findMany({
    orderBy: { billingDate: "asc" },
  });
}

// Get single subscription
export async function getSubscription(id: number) {
  return await prisma.subscription.findUnique({
    where: { id },
  });
}

// Create subscription
export async function createSubscription(data: {
  name: string;
  description: string;
  billingDate: number;
  amount: number;
  currency: string;
  category: string;
  icon: string;
  color: string;
  aggressiveMode: boolean;
}) {
  const subscription = await prisma.subscription.create({ data });
  revalidatePath("/subscriptions");
  revalidatePath("/dashboard");
  return subscription;
}

// Update subscription
export async function updateSubscription(
  id: number,
  data: {
    name?: string;
    description?: string;
    billingDate?: number;
    amount?: number;
    currency?: string;
    category?: string;
    icon?: string;
    color?: string;
    isActive?: boolean;
    aggressiveMode?: boolean;
  },
) {
  const subscription = await prisma.subscription.update({
    where: { id },
    data,
  });
  revalidatePath("/subscriptions");
  revalidatePath("/dashboard");
  revalidatePath(`/subscriptions/${id}`);
  return subscription;
}

// Delete subscription
export async function deleteSubscription(id: number) {
  await prisma.notificationLog.deleteMany({
    where: { subscriptionId: id },
  });
  await prisma.subscription.delete({
    where: { id },
  });
  revalidatePath("/subscriptions");
  revalidatePath("/dashboard");
}
