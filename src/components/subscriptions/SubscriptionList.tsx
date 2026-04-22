import SubscriptionCard from "./SubscriptionCard";
import { UpcomingRenewal, Category } from "@/types";

const categories: Category[] = [
  "Entertainment",
  "Music",
  "Cloud Storage",
  "Productivity",
  "Lifestyle",
];

export default function SubscriptionList({
  renewals,
}: {
  renewals: UpcomingRenewal[];
}) {
  // Group by category
  const grouped = categories.reduce(
    (acc, category) => {
      const items = renewals.filter((r) => r.category === category);
      if (items.length > 0) acc[category] = items;
      return acc;
    },
    {} as Record<string, UpcomingRenewal[]>,
  );

  return (
    <div className="flex flex-col gap-8">
      {Object.entries(grouped).map(([category, subs]) => (
        <div key={category}>
          {/* Category header */}
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              {category}
            </h2>
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400">{subs.length} active</span>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-3">
            {subs.map((sub) => (
              <SubscriptionCard key={sub.id} sub={sub} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
