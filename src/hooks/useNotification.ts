"use client";

import { useEffect, useState } from "react";

export function useNotifications() {
  const [permission, setPermission] =
    useState<NotificationPermission>("default");
  const [swRegistered, setSwRegistered] = useState(false);

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("SubPay SW registered:", reg.scope);
          setSwRegistered(true);
        })
        .catch((err) => console.error("SW registration failed:", err));
    }
  }, []);

  const requestPermission = async () => {
    if (!("Notification" in window)) return "denied" as NotificationPermission;
    const result = await Notification.requestPermission();
    setPermission(result);
    return result;
  };

  const sendTestNotification = async (title: string, body: string) => {
    if (!("Notification" in window)) {
      console.warn("Notifications not supported on this browser");
      return;
    }

    if (Notification.permission !== "granted") {
      console.warn("Notification permission not granted");
      return;
    }

    // Check if SW showNotification is supported (not Safari)
    const swSupported = "serviceWorker" in navigator && "PushManager" in window;

    if (swSupported) {
      try {
        const reg = await navigator.serviceWorker.ready;

        // Safari doesn't support showNotification on SW registration
        if (typeof reg.showNotification === "function") {
          await reg.showNotification(title, {
            body,
            icon: "/icons/icon-192.png",
            badge: "/icons/icon-192.png",
            requireInteraction: true,
          });
          console.log("Notification sent via SW!");
          return;
        }
      } catch (err) {
        console.warn("SW notification failed, falling back:", err);
      }
    }

    // Fallback — direct Notification API (works on Safari + older browsers)
    try {
      new Notification(title, {
        body,
        icon: "/icons/icon-192.png",
      });
      console.log("Notification sent via direct API!");
    } catch (err) {
      console.error("All notification methods failed:", err);
    }
  };

  return {
    permission,
    swRegistered,
    requestPermission,
    sendTestNotification,
  };
}
