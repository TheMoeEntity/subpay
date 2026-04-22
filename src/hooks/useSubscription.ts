import {
  getDaysUntilBilling,
  getSpendByCategory,
  getTotalMonthlySpend,
  getUpcomingRenewals,
} from "@/lib/data/subscriptions";
import { subscriptions } from "@/lib/data/constants";

export function useSubscriptions() {
  const totalMonthlySpend = getTotalMonthlySpend(subscriptions);
  const upcomingRenewals = getUpcomingRenewals(subscriptions);
  const spendByCategory = getSpendByCategory(subscriptions);

  return {
    subscriptions,
    totalMonthlySpend,
    upcomingRenewals,
    spendByCategory,
  };
}
