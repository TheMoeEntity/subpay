"use client";

import { useState } from "react";

const notificationOptions = [
  {
    key: "billingReminders",
    label: "Billing Reminders",
    description: "Get notified before subscriptions renew",
  },
  {
    key: "aggressiveAlerts",
    label: "Aggressive Alerts",
    description: "Daily reminders 5 days before critical billing dates",
  },
  {
    key: "paymentFailures",
    label: "Payment Failures",
    description: "Instant alert when a card charge fails",
  },
  {
    key: "weeklyDigest",
    label: "Weekly Digest",
    description: "Summary of upcoming bills every Monday",
  },
];

export default function SettingsNotifications() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    billingReminders: true,
    aggressiveAlerts: true,
    paymentFailures: true,
    weeklyDigest: false,
  });

  const toggle = (key: string) => {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-sm font-bold text-gray-800 mb-4">
        Notification Preferences
      </h2>
      <div className="flex flex-col gap-3">
        {notificationOptions.map((opt) => (
          <div
            key={opt.key}
            className="flex items-center justify-between p-3 rounded-xl border border-gray-100"
          >
            <div>
              <p className="text-sm font-semibold text-gray-700">{opt.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{opt.description}</p>
            </div>
            <button
              onClick={() => toggle(opt.key)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                enabled[opt.key] ? "bg-[#1e3a5f]" : "bg-gray-200"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                  enabled[opt.key] ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
