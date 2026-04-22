export default function QuickActions() {
  return (
    <div className="flex flex-col gap-3">
      {/* Quick Analysis */}
      <div className="bg-[#1e3a5f] rounded-2xl p-5 text-white">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect
                x="2"
                y="5"
                width="20"
                height="14"
                rx="2"
                stroke="white"
                strokeWidth="2"
              />
              <path d="M2 10h20" stroke="white" strokeWidth="2" />
            </svg>
          </div>
          <span className="text-sm font-bold">Quick Analysis</span>
        </div>
        <p className="text-xs text-white/70 mb-3">
          Review your subscriptions for potential savings.
        </p>
        <button className="w-full bg-white/20 hover:bg-white/30 transition-colors text-white text-xs font-semibold py-2 rounded-lg">
          Review Usage
        </button>
      </div>

      {/* Payment Alerts */}
      <div className="bg-[#7f1d1d] rounded-2xl p-5 text-white">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="12"
                y1="9"
                x2="12"
                y2="13"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="17" r="0.5" fill="white" stroke="white" />
            </svg>
            <span className="text-sm font-bold">Payment Alerts</span>
          </div>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-semibold">
            2 URGENT
          </span>
        </div>
        <p className="text-xs text-white/70">
          You have subscriptions billing within the next 3 days. Fund your card.
        </p>
      </div>

      {/* Add New Contract */}
      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 hover:border-[#1e3a5f] transition-colors cursor-pointer group">
        <div className="w-10 h-10 bg-gray-100 group-hover:bg-[#1e3a5f]/10 rounded-full flex items-center justify-center transition-colors">
          <span className="text-xl text-gray-400 group-hover:text-[#1e3a5f]">
            +
          </span>
        </div>
        <p className="text-sm font-bold text-gray-600 group-hover:text-[#1e3a5f] transition-colors">
          Add New Contract
        </p>
        <p className="text-xs text-gray-400 text-center">
          Deploy a new subscription into your architected budget.
        </p>
      </div>
    </div>
  );
}
