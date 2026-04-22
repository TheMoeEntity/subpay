import { Subscription, UpcomingRenewal, UrgencyLevel } from "@/types";

// Get how many days until next billing
export function getDaysUntilBilling(billingDate: number): number {
  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  let nextBilling = new Date(currentYear, currentMonth, billingDate);

  // If billing date has already passed this month, move to next month
  if (billingDate <= currentDay) {
    nextBilling = new Date(currentYear, currentMonth + 1, billingDate);
  }

  const diffTime = nextBilling.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

// Determine urgency level based on days until billing
export function getUrgencyLevel(daysUntil: number): UrgencyLevel {
  if (daysUntil <= 1) return "critical";
  if (daysUntil <= 3) return "warning";
  return "safe";
}

// Get total monthly spend
export function getTotalMonthlySpend(subscriptions: Subscription[]): number {
  return subscriptions
    .filter((sub) => sub.isActive)
    .reduce((total, sub) => total + sub.amount, 0);
}

// Get subscriptions sorted by nearest billing date
export function getUpcomingRenewals(
  subscriptions: Subscription[],
): UpcomingRenewal[] {
  return subscriptions
    .filter((sub) => sub.isActive)
    .map((sub) => ({
      ...sub,
      daysUntil: getDaysUntilBilling(sub.billingDate),
      urgency: getUrgencyLevel(getDaysUntilBilling(sub.billingDate)),
    }))
    .sort((a, b) => a.daysUntil - b.daysUntil);
}

// Get spend grouped by category
export function getSpendByCategory(
  subscriptions: Subscription[],
): Record<string, number> {
  return subscriptions
    .filter((sub) => sub.isActive)
    .reduce(
      (acc, sub) => {
        acc[sub.category] = (acc[sub.category] || 0) + sub.amount;
        return acc;
      },
      {} as Record<string, number>,
    );
}

// Format urgency into a readable label
export function getUrgencyLabel(daysUntil: number): string {
  if (daysUntil === 0) return "Due today";
  if (daysUntil === 1) return "Due tomorrow";
  return `In ${daysUntil} days`;
}
