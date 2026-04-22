import SubscriptionList from "@/components/subscriptions/SubscriptionList";
import { getSubscriptions } from "@/lib/actions/subscription";
import { getUpcomingRenewals } from "@/lib/data/subscriptions";

import Link from "next/link";

export default async function SubscriptionsPage() {
  const subscriptions = await getSubscriptions();
  const renewals = getUpcomingRenewals(subscriptions);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Subscriptions</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Manage and monitor your recurring expenses.
          </p>
        </div>
        <Link
          href="/subscriptions/new"
          className="bg-[#1e3a5f] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#162d4a] transition-colors flex items-center gap-2"
        >
          <span className="text-base leading-none">+</span>
          Add Subscription
        </Link>
      </div>
      <SubscriptionList renewals={renewals} />
    </div>
  );
}
