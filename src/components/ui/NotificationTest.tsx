"use client";

import { useNotifications } from "@/hooks/useNotification";

export default function NotificationTest() {
  const { permission, sendTestNotification } = useNotifications();

  const handleTest = async () => {
    console.log("Current permission:", permission);

    // Try direct Notification API first
    if (permission === "granted") {
      console.log("Trying direct Notification API...");
      try {
        new Notification("SubPay Direct Test", {
          body: "This is a direct notification — no service worker.",
          icon: "/icons/icon-192.png",
        });
        console.log("Direct notification fired!");
      } catch (err) {
        console.error("Direct notification failed:", err);
      }

      // Also try via SW
      console.log("Trying SW notification...");
      await sendTestNotification(
        "SubPay SW Test 🔔",
        "This fired through the service worker.",
      );
    } else {
      console.log("Permission not granted:", permission);
    }
  };

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
      <div>
        <p className="text-sm font-bold text-amber-800">
          Notification Debug Panel
        </p>
        <p className="text-xs text-amber-600 mt-0.5">
          Permission status: <span className="font-bold">{permission}</span>
        </p>
      </div>
      <button
        onClick={handleTest}
        className="bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors"
      >
        Fire Test Notification
      </button>
    </div>
  );
}
