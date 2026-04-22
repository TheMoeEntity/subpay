"use client";

import { useNotifications } from "@/hooks/useNotification";
import { useState } from "react";

export default function NotificationPrompt() {
  const { permission, requestPermission, sendTestNotification } =
    useNotifications();
  const [dismissed, setDismissed] = useState(false);

  if (permission === "granted" || permission === "denied" || dismissed)
    return null;

  const handleEnable = async () => {
    console.log("Requesting permission...");
    const result = await requestPermission();
    console.log("Permission result:", result);

    if (result === "granted") {
      console.log("Sending test notification...");
      await sendTestNotification(
        "SubPay is ready! 🎉",
        "You'll now receive aggressive reminders before your subscriptions renew.",
      );
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md bg-[#1e3a5f] text-white rounded-2xl p-4 shadow-2xl flex items-start gap-4">
      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13.73 21a2 2 0 0 1-3.46 0"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold">Enable Push Notifications</p>
        <p className="text-xs text-white/60 mt-0.5">
          Get aggressive reminders before your cards get billed.
        </p>
        <div className="flex gap-2 mt-3">
          <button
            onClick={handleEnable}
            className="bg-white text-[#1e3a5f] text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors"
          >
            Enable
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="text-white/60 text-xs font-semibold px-3 py-2 hover:text-white transition-colors"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
