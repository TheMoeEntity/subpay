import AssetAllocation from "@/components/dashboard/AssetAllocation";
import QuickActions from "@/components/dashboard/QuickActions";
import UpcomingRenewals from "@/components/dashboard/UpcomingRenewals";
import { getSubscriptions } from "@/lib/actions/subscription";
import {
  getSpendByCategory,
  getTotalMonthlySpend,
  getUpcomingRenewals,
} from "@/lib/data/subscriptions";

export default async function DashboardPage() {
  const subscriptions = await getSubscriptions();
  const totalMonthlySpend = getTotalMonthlySpend(subscriptions);
  const upcomingRenewals = getUpcomingRenewals(subscriptions);
  const spendByCategory = getSpendByCategory(subscriptions);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
          Total Monthly Architecture
        </p>
        <div className="flex items-end gap-3">
          <h1 className="text-4xl font-bold text-gray-900">
            ${totalMonthlySpend.toFixed(2)}
          </h1>
          <span className="text-sm font-semibold text-green-500 mb-1">
            +12% from last month
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UpcomingRenewals renewals={upcomingRenewals} />
        </div>
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
        <div className="lg:col-span-2">
          <AssetAllocation
            spendByCategory={spendByCategory}
            total={totalMonthlySpend}
          />
        </div>
      </div>
    </div>
  );
}
