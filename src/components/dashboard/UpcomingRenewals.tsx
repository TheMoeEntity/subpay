import { getUrgencyLabel } from "@/lib/data/subscriptions";
import { UpcomingRenewal } from "@/types";

const urgencyStyles = {
  critical: "bg-red-100 text-red-600",
  warning: "bg-yellow-100 text-yellow-700",
  safe: "bg-green-100 text-green-700",
};

function RenewalItem({ sub }: { sub: UpcomingRenewal }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ backgroundColor: sub.color + "20" }}
        >
          {sub.icon}
        </div>
        {/* Info */}
        <div>
          <p className="text-sm font-semibold text-gray-800">{sub.name}</p>
          <p className="text-xs text-gray-400">{sub.description}</p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex flex-col items-end gap-1">
        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${urgencyStyles[sub.urgency]}`}
        >
          {getUrgencyLabel(sub.daysUntil).toUpperCase()}
        </span>
        <span className="text-sm font-bold text-gray-800">
          ${sub.amount.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default function UpcomingRenewals({
  renewals,
}: {
  renewals: UpcomingRenewal[];
}) {
  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-base font-bold text-gray-800">Upcoming Renewals</h2>
        <button className="text-xs text-[#1e3a5f] font-semibold hover:underline">
          View Calendar
        </button>
      </div>
      <div>
        {renewals.map((sub) => (
          <RenewalItem key={sub.id} sub={sub} />
        ))}
      </div>
    </div>
  );
}
