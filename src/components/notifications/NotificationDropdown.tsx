"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Check, UserPlus, Heart, MessageSquare, UserCheck, AtSign } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import {
  useNotifications,
  useUnreadNotificationCount,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
  useSignalRNotifications,
} from "@/lib/hooks/useNotifications";
import type { NotificationDto } from "@/lib/api/notifications.api";
import { formatTimeAgo } from "@/lib/utils";

const NOTIFICATION_CONFIG: Record<
  number,
  { icon: typeof Bell; label: string; color: string }
> = {
  0: { icon: MessageSquare, label: "yeni mesaj gönderdi", color: "text-blue-500" },
  1: { icon: UserPlus, label: "bağlantı isteği gönderdi", color: "text-bridge-orange" },
  2: { icon: UserCheck, label: "bağlantı isteğinizi kabul etti", color: "text-emerald-500" },
  3: { icon: Heart, label: "gönderinizi beğendi", color: "text-rose-500" },
  4: { icon: AtSign, label: "gönderinize yorum yaptı", color: "text-purple-500" },
  5: { icon: UserPlus, label: "sizi takip etmeye başladı", color: "text-sky-500" },
};

function NotificationItem({
  notification,
  onRead,
}: {
  notification: NotificationDto;
  onRead: (id: string) => void;
}) {
  const config = NOTIFICATION_CONFIG[notification.type] ?? {
    icon: Bell,
    label: "bildirim",
    color: "text-bridge-muted",
  };
  const Icon = config.icon;

  return (
    <button
      onClick={() => !notification.isRead && onRead(notification.id)}
      className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-bridge-cream/50 ${
        !notification.isRead ? "bg-bridge-orange/5" : ""
      }`}
    >
      <div className="relative shrink-0">
        <Avatar
          name={notification.actorUserName ?? "?"}
          size="sm"
          userId={notification.actorId}
        />
        <span
          className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white flex items-center justify-center`}
        >
          <Icon className={`w-2.5 h-2.5 ${config.color}`} />
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-bridge-dark leading-snug">
          <span className="font-semibold">
            {notification.actorUserName ?? "Birisi"}
          </span>{" "}
          {config.label}
        </p>
        {notification.message && (
          <p className="text-xs text-bridge-muted mt-0.5 truncate">
            {notification.message}
          </p>
        )}
        <p className="text-[11px] text-bridge-muted mt-1">
          {formatTimeAgo(notification.createdAt)}
        </p>
      </div>
      {!notification.isRead && (
        <span className="w-2 h-2 bg-bridge-orange rounded-full shrink-0 mt-2" />
      )}
    </button>
  );
}

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: notificationsData } = useNotifications();
  const { data: unreadData } = useUnreadNotificationCount();
  const markAsRead = useMarkNotificationAsRead();
  const markAllAsRead = useMarkAllNotificationsAsRead();

  // Listen for real-time notifications
  useSignalRNotifications();

  const unreadCount = unreadData?.count ?? 0;
  const notifications = notificationsData?.items ?? [];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full hover:bg-bridge-cream transition-colors relative"
      >
        <Bell className="w-5 h-5 text-bridge-dark" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-bridge-orange rounded-full flex items-center justify-center">
            <span className="text-[10px] font-bold text-white leading-none px-1">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[380px] bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-sm text-bridge-dark">
              Bildirimler
            </h3>
            {unreadCount > 0 && (
              <button
                onClick={() => markAllAsRead.mutate()}
                className="flex items-center gap-1 text-xs text-bridge-orange hover:text-bridge-orange-hover transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                Tümünü okundu işaretle
              </button>
            )}
          </div>

          {/* Notification list */}
          <div className="max-h-[400px] overflow-y-auto divide-y divide-gray-50">
            {notifications.length === 0 ? (
              <div className="py-10 text-center">
                <Bell className="w-10 h-10 text-bridge-muted/20 mx-auto mb-2" />
                <p className="text-sm text-bridge-muted">
                  Henüz bildiriminiz yok
                </p>
              </div>
            ) : (
              notifications.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  onRead={(id) => markAsRead.mutate(id)}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
