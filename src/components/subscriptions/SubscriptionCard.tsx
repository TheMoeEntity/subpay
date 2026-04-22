"use client";

import Link from "next/link";
import { getUrgencyLabel } from "@/lib/data/subscriptions";
import { UpcomingRenewal } from "@/types";

const urgencyStyles = {
  critical: "bg-red-100 text-red-600",
  warning: "bg-yellow-100 text-yellow-700",
  safe: "bg-green-100 text-green-700",
};

export default function SubscriptionCard({ sub }: { sub: UpcomingRenewal }) {
  return (
    <Link href={`/subscriptions/${sub.id}`}>
      <div className="bg-white rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer group">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
            style={{ backgroundColor: sub.color + "20" }}
          >
            {sub.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-gray-800 group-hover:text-[#1e3a5f] transition-colors">
                {sub.name}
              </p>
              {sub.aggressiveMode && (
                <span className="text-[10px] bg-[#1e3a5f] text-white px-2 py-0.5 rounded-full font-semibold">
                  AGGRESSIVE
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-0.5">{sub.description}</p>
            <p className="text-xs text-gray-400 mt-0.5 capitalize">
              {sub.category}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="text-base font-bold text-gray-800">
            ${sub.amount.toFixed(2)}
            <span className="text-xs text-gray-400 font-normal">/mo</span>
          </span>
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${urgencyStyles[sub.urgency]}`}
          >
            {getUrgencyLabel(sub.daysUntil).toUpperCase()}
          </span>
          <p className="text-xs text-gray-400">
            Bills on day {sub.billingDate}
          </p>
        </div>
      </div>
    </Link>
  );
}
