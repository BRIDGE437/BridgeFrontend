import apiClient from "./client";
import type {
  ApiPaginatedWrapper,
  PaginatedResponse,
} from "@/lib/types/api.types";

export interface NotificationDto {
  id: string;
  userId: string;
  actorId: string;
  actorUserName: string | null;
  actorProfileImage: string | null;
  type: number; // 0=NewMessage,1=ConnectionRequest,2=ConnectionAccepted,3=PostLiked,4=PostCommented,5=NewFollower
  referenceId: string | null;
  message: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface UnreadCountResponse {
  count: number;
}

export async function getNotifications(
  userId: string,
  page = 1,
  size = 20
): Promise<PaginatedResponse<NotificationDto>> {
  const { data } = await apiClient.get<
    ApiPaginatedWrapper<NotificationDto>
  >("/Notification", { params: { userId, page, size } });
  return data.data;
}

export async function getUnreadCount(
  userId: string
): Promise<UnreadCountResponse> {
  const { data } = await apiClient.get<UnreadCountResponse>(
    "/Notification/unread-count",
    { params: { userId } }
  );
  return data;
}

export async function markAsRead(id: string): Promise<void> {
  await apiClient.put(`/Notification/${id}/read`);
}

export async function markAllAsRead(userId: string): Promise<void> {
  await apiClient.put("/Notification/read-all", null, {
    params: { userId },
  });
}

export async function deleteNotification(id: string): Promise<void> {
  await apiClient.delete(`/Notification/${id}`);
}
