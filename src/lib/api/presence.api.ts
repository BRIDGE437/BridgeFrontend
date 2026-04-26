import apiClient from "./client";

export interface OnlineStatusResponse {
  statuses: Record<string, boolean>;
}

export async function getOnlineStatuses(
  userIds: string[]
): Promise<OnlineStatusResponse> {
  const { data } = await apiClient.post<OnlineStatusResponse>(
    "/Presence/online-status",
    { userIds }
  );
  return data;
}
