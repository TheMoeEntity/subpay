"use client";

import { useState } from "react";
import { NotificationChannel } from "@/types";

const channelConfig: Record<
  NotificationChannel,
  { label: string; description: string; icon: React.ReactNode }
> = {
  push: {
    label: "Push Notifications",
    description: "Mobile and Desktop",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M13.73 21a2 2 0 0 1-3.46 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  whatsapp: {
    label: "WhatsApp",
    description: "via Twilio Business API",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  email: {
    label: "Email Notifications",
    description: "via your email address",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <polyline
          points="22,6 12,13 2,6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  sms: {
    label: "SMS",
    description: "via Twilio or Termii",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
};

export default function DeliveryChannels({
  channels,
}: {
  channels: NotificationChannel[];
}) {
  const [active, setActive] = useState<NotificationChannel[]>(channels);

  const toggle = (channel: NotificationChannel) => {
    setActive((prev) =>
      prev.includes(channel)
        ? prev.filter((c) => c !== channel)
        : [...prev, channel],
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="#1e3a5f" strokeWidth="2" />
          <path
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"
            stroke="#1e3a5f"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <h2 className="text-sm font-bold text-gray-800">Delivery Channels</h2>
      </div>

      <div className="flex flex-col gap-3">
        {(["whatsapp", "push", "email", "sms"] as NotificationChannel[]).map(
          (channel) => {
            const config = channelConfig[channel];
            const isActive = active.includes(channel);
            return (
              <div
                key={channel}
                className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500">
                    {config.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700">
                      {config.label}
                    </p>
                    <p className="text-xs text-gray-400">
                      {config.description}
                    </p>
                  </div>
                </div>
                {/* Toggle */}
                <button
                  onClick={() => toggle(channel)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    isActive ? "bg-[#1e3a5f]" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                      isActive ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}
