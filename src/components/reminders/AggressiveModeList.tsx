"use client";

import { useState } from "react";
import { Subscription } from "@/types";

export default function AggressiveModeList({
  subscriptions,
}: {
  subscriptions: Subscription[];
}) {
  const [aggressiveIds, setAggressiveIds] = useState<number[]>(
    subscriptions.filter((s) => s.aggressiveMode).map((s) => s.id),
  );

  const toggle = (id: number) => {
    setAggressiveIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-gray-800">
          Aggressive Reminders
        </h2>
        <span className="text-[10px] bg-[#7f1d1d] text-white px-2 py-0.5 rounded-full font-semibold">
          HIGH PRIORITY
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {subscriptions.map((sub) => {
          const isAggressive = aggressiveIds.includes(sub.id);
          return (
            <div
              key={sub.id}
              className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                isAggressive
                  ? "border-[#1e3a5f]/20 bg-[#1e3a5f]/5"
                  : "border-gray-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: sub.color + "20" }}
                >
                  {sub.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    {sub.name}
                  </p>
                  <p className="text-xs text-gray-400">{sub.description}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] font-semibold text-gray-400 uppercase">
                  {isAggressive ? "Aggressive Mode" : "Standard Only"}
                </span>
                <button
                  onClick={() => toggle(sub.id)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    isAggressive ? "bg-[#1e3a5f]" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                      isAggressive ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Aggressive mode explainer */}
      <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl">
        <p className="text-xs font-bold text-amber-700 mb-1">
          What is Aggressive Mode?
        </p>
        <p className="text-xs text-amber-600">
          Aggressive mode sends daily notifications starting 5 days before
          billing, plus a WhatsApp alert 1 hour before to ensure zero service
          interruptions.
        </p>
      </div>
    </div>
  );
}
