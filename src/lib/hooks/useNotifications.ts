"use client";

import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as notificationsApi from "@/lib/api/notifications.api";
import type { NotificationDto } from "@/lib/api/notifications.api";
import type { PaginatedResponse } from "@/lib/types/api.types";
import { useAuth } from "@/lib/providers/AuthProvider";
import { useSignalR } from "@/lib/providers/SignalRProvider";

export function useNotifications(page = 1, size = 20) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["notifications", user?.id, page, size],
    queryFn: () => notificationsApi.getNotifications(user!.id, page, size),
    enabled: !!user?.id,
  });
}

export function useUnreadNotificationCount() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["notifications-unread-count", user?.id],
    queryFn: () => notificationsApi.getUnreadCount(user!.id),
    enabled: !!user?.id,
    refetchInterval: 60000, // Fallback: refresh every 60s
  });
}

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });
}

export function useMarkAllNotificationsAsRead() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationsApi.markAllAsRead(user!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });
}

export function useSignalRNotifications() {
  const { getNotificationHub, isConnected } = useSignalR();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    const hub = getNotificationHub();
    if (!hub || !user?.id) return;

    const handler = (payload: NotificationDto) => {
      // Increment unread count in cache
      queryClient.setQueryData<{ count: number }>(
        ["notifications-unread-count", user.id],
        (old) => ({ count: (old?.count ?? 0) + 1 })
      );

      // Prepend new notification to every paginated notifications cache for
      // this user. Avoids a refetch for each open list query.
      queryClient.setQueriesData<PaginatedResponse<NotificationDto>>(
        { queryKey: ["notifications", user.id] },
        (old) => {
          if (!old) return old;
          if (old.items.some((n) => n.id === payload.id)) return old;
          return {
            ...old,
            items: [payload, ...old.items].slice(0, old.size),
            totalCount: old.totalCount + 1,
          };
        }
      );
    };

    hub.on("ReceiveNotification", handler);

    return () => {
      hub.off("ReceiveNotification", handler);
    };
  }, [getNotificationHub, user?.id, queryClient, isConnected]);
}
