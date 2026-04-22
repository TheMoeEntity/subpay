import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f4f6f9] font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div>
          <span className="text-lg font-bold text-[#1e3a5f]">SubPay</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest ml-2">
            Financial Architect
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#features"
            className="text-sm text-gray-500 hover:text-[#1e3a5f] transition-colors"
          >
            Features
          </Link>
          <Link
            href="#optimize"
            className="text-sm text-gray-500 hover:text-[#1e3a5f] transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="#visibility"
            className="text-sm text-gray-500 hover:text-[#1e3a5f] transition-colors"
          >
            Security
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-gray-600 hover:text-[#1e3a5f] transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="bg-[#1e3a5f] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#162d4a] transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-bold text-[#1e3a5f] bg-[#1e3a5f]/10 px-3 py-1.5 rounded-full uppercase tracking-widest mb-6">
              Master Your Cash Flow
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
              The Financial Architect for your{" "}
              <span className="text-[#1e3a5f]">Subscriptions.</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              Stop the bleed. Organize, optimize, and oversee every recurring
              payment with architectural precision. SubPay turns subscription
              chaos into structural clarity.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="bg-[#1e3a5f] text-white font-bold px-6 py-3.5 rounded-xl hover:bg-[#162d4a] transition-colors"
              >
                Start Saving Now
              </Link>
              <Link
                href="#features"
                className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#1e3a5f] transition-colors"
              >
                <div className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <polygon points="5,3 19,12 5,21" fill="currentColor" />
                  </svg>
                </div>
                How it works
              </Link>
            </div>
          </div>

          {/* Hero card mockup */}
          <div className="relative">
            <div className="bg-[#1e3a5f] rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest">
                    Total Savings
                  </p>
                  <p className="text-white text-3xl font-black mt-1">
                    $1,240.00
                  </p>
                </div>
                <span className="text-xs bg-green-400/20 text-green-400 font-bold px-3 py-1.5 rounded-full">
                  +12% this yr
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  {
                    name: "Netflix",
                    amount: "$19.99",
                    icon: "🎬",
                    days: "2 days",
                    urgent: true,
                  },
                  {
                    name: "iCloud+",
                    amount: "$9.99",
                    icon: "☁️",
                    days: "Tomorrow",
                    urgent: true,
                  },
                  {
                    name: "Spotify Duo",
                    amount: "$14.99",
                    icon: "🎵",
                    days: "14 days",
                    urgent: false,
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between bg-white/10 rounded-2xl px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center text-lg">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">
                          {item.name}
                        </p>
                        <p className="text-white/40 text-xs">
                          {item.amount}/mo
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        item.urgent
                          ? "bg-red-400/20 text-red-400"
                          : "bg-green-400/20 text-green-400"
                      }`}
                    >
                      {item.days}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="#22c55e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs font-black text-gray-800">Card Funded!</p>
                <p className="text-[10px] text-gray-400">Reminder worked 🎉</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              No More Surprises
            </span>
            <h2 className="text-4xl font-black text-gray-900 mt-3 mb-6 leading-tight">
              Aggressive Reminders. Prevent Unwanted Charges.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Most apps wait until {`you've`} been charged. SubPay monitors
              vendor announcements and renewal windows with military precision,
              giving you time to act before your money leaves your account.
            </p>
            <div className="flex flex-col gap-3">
              {[
                "Price increase early-detection",
                "48-hour trial expiration pings",
                "Multi-channel alerts (WhatsApp, Push)",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-[#1e3a5f] rounded-full flex items-center justify-center shrink-0">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-gray-700">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Alert cards */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="12"
                      y1="9"
                      x2="12"
                      y2="13"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="12"
                      cy="17"
                      r="0.5"
                      fill="#f97316"
                      stroke="#f97316"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Price Hike Alert
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Netflix is increasing by $2.00 next month. We detected this
                    15 days ahead of your bank.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="#ef4444"
                      strokeWidth="2"
                    />
                    <line
                      x1="12"
                      y1="8"
                      x2="12"
                      y2="12"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="12"
                      cy="16"
                      r="0.5"
                      fill="#ef4444"
                      stroke="#ef4444"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Trial Ending
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Your trial ends in 48 hours. Cancel now to avoid the $499
                    charge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optimization Engine */}
      <section id="optimize" className="py-20 bg-white">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              Efficiency First
            </span>
            <h2 className="text-4xl font-black text-gray-900 mt-3">
              Optimization Engine
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              SubPay analyzes your usage patterns and billing cycles to find
              hidden savings in the architecture of your lifestyle.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "📅",
                title: "Annual Pivot",
                description:
                  "Save up to 30% by switching to annual plans. We calculate the break-even point for every service you use.",
              },
              {
                icon: "👻",
                title: "Ghost Hunting",
                description:
                  "Identify subscriptions with zero usage over the last 60 days. Cancel with one tap from the dashboard.",
              },
              {
                icon: "📦",
                title: "Bundle Mapping",
                description:
                  "Stop paying twice. We detect overlapping features between services and recommend superior bundles.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-[#f4f6f9] rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="text-base font-bold text-gray-800 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Visibility */}
      <section
        id="visibility"
        className="py-20 px-6 md:px-16 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Mini dashboard mockup */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Subscription Blueprint
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                { name: "Netflix Premium", amount: "$19.99/mo", icon: "🎬" },
                { name: "Adobe CC", amount: "$54.99/mo", icon: "🎨" },
                { name: "Slack Pro", amount: "$15.00/mo", icon: "💬" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <p className="text-sm font-semibold text-gray-700">
                      {item.name}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-gray-800">
                    {item.amount}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between">
                <p className="text-xs text-gray-400 font-semibold">
                  Total Monthly Spend
                </p>
                <p className="text-xs font-black text-[#1e3a5f]">$342.12</p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              Complete Visibility
            </span>
            <h2 className="text-4xl font-black text-gray-900 mt-3 mb-6 leading-tight">
              One Architect&#39;s View.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Your entire digital footprint, mapped and measured in a single,
              high-fidelity interface designed for clarity.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-[#1e3a5f] text-white font-bold px-6 py-3.5 rounded-xl hover:bg-[#162d4a] transition-colors"
            >
              Explore Dashboard
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-6 px-6 md:px-16 max-w-7xl mx-auto mb-10">
        <div className="bg-[#1e3a5f] rounded-3xl px-8 py-14 text-center text-white">
          <h2 className="text-4xl font-black mb-3">
            Ready to rebuild your finances?
          </h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto">
            Join users who have regained control of their subscription
            architecture with SubPay.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="bg-white text-[#1e3a5f] font-bold px-6 py-3.5 rounded-xl hover:bg-white/90 transition-colors"
            >
              Get Started for Free
            </Link>
            <Link
              href="/dashboard"
              className="border-2 border-white/30 text-white font-bold px-6 py-3.5 rounded-xl hover:border-white/60 transition-colors"
            >
              Talk to an Architect
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-sm font-bold text-[#1e3a5f]">SubPay</span>
          <div className="flex items-center gap-6">
            {[
              "Privacy Policy",
              "Terms of Service",
              "Help Center",
              "API Status",
            ].map((link) => (
              <Link
                key={link}
                href="#"
                className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
