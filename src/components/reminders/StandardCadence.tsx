"use client";

import { useState } from "react";

const options = [7, 3, 1];

export default function StandardCadence({ cadence }: { cadence: number[] }) {
  const [selected, setSelected] = useState<number[]>(cadence);

  const toggle = (day: number) => {
    setSelected((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-1">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#1e3a5f" strokeWidth="2" />
          <polyline
            points="12 6 12 12 16 14"
            stroke="#1e3a5f"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <h2 className="text-sm font-bold text-gray-800">Standard Cadence</h2>
      </div>
      <p className="text-xs text-gray-400 mb-4">
        Select how many days in advance you want to receive payment reminders.
      </p>
      <div className="flex gap-3">
        {options.map((day) => {
          const isSelected = selected.includes(day);
          return (
            <button
              key={day}
              onClick={() => toggle(day)}
              className={`flex-1 flex flex-col items-center py-4 rounded-xl border-2 transition-all font-bold ${
                isSelected
                  ? "border-[#1e3a5f] bg-[#1e3a5f]/5 text-[#1e3a5f]"
                  : "border-gray-100 text-gray-400 hover:border-gray-200"
              }`}
            >
              <span className="text-xl">{day}</span>
              <span className="text-[10px] uppercase tracking-widest mt-1">
                {day === 1 ? "Day" : "Days"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
