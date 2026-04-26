"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { useSignalR } from "@/lib/providers/SignalRProvider";
import { useAuth } from "@/lib/providers/AuthProvider";
import type { NotificationDto } from "@/lib/api/notifications.api";

const TOAST_LABELS: Record<number, string> = {
  0: "Yeni mesaj",
  1: "Bağlantı isteği",
  2: "Bağlantı kabul edildi",
  3: "Gönderi beğenildi",
  4: "Yeni yorum",
  5: "Yeni takipçi",
};

export function NotificationToast() {
  const { getNotificationHub, isConnected } = useSignalR();
  const { user } = useAuth();

  useEffect(() => {
    const hub = getNotificationHub();
    if (!hub || !user?.id) return;

    const handler = (payload: NotificationDto) => {
      const title = TOAST_LABELS[payload.type] ?? "Bildirim";
      const actor = payload.actorUserName ?? "Birisi";

      toast(title, {
        description: payload.message
          ? `${actor}: ${payload.message}`
          : actor,
        duration: 4000,
      });
    };

    hub.on("ReceiveNotification", handler);

    return () => {
      hub.off("ReceiveNotification", handler);
    };
  }, [getNotificationHub, user?.id, isConnected]);

  return null;
}
