const categoryColors: Record<string, string> = {
  Entertainment: "#1e3a5f",
  "Cloud Storage": "#64748b",
  Music: "#3b82f6",
  Productivity: "#8b5cf6",
  Lifestyle: "#f59e0b",
};

export default function AssetAllocation({
  spendByCategory,
  total,
}: {
  spendByCategory: Record<string, number>;
  total: number;
}) {
  return (
    <div className="bg-white rounded-2xl p-5">
      <h2 className="text-base font-bold text-gray-800 mb-4">
        Asset Allocation
      </h2>
      <div className="flex flex-col gap-4">
        {Object.entries(spendByCategory).map(([category, amount]) => {
          const percentage = Math.round((amount / total) * 100);
          const color = categoryColors[category] ?? "#cbd5e1";
          return (
            <div key={category}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  {category}
                </span>
                <span className="text-xs font-bold text-gray-700">
                  ${amount.toFixed(2)}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <button className="w-full mt-5 border border-gray-200 text-sm font-semibold text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
        Detailed Report
      </button>
    </div>
  );
}
