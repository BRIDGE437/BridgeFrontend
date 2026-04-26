import apiClient from "./client";
import type {
  ApiPaginatedWrapper,
  PaginatedResponse,
  BackendMessageDto,
} from "@/lib/types/api.types";

export async function getMessages(
  connectionId: string,
  page = 1,
  size = 50
): Promise<PaginatedResponse<BackendMessageDto>> {
  const { data } = await apiClient.get<ApiPaginatedWrapper<BackendMessageDto>>(
    "/Message",
    { params: { connectionId, page, size } }
  );
  return data.data;
}

export async function createMessage(body: {
  connectionId: string;
  senderId: string;
  content: string;
}): Promise<BackendMessageDto> {
  const { data } = await apiClient.post<BackendMessageDto>("/Message", body);
  return data;
}

export async function markAsRead(id: string): Promise<BackendMessageDto> {
  const { data } = await apiClient.put<BackendMessageDto>(
    `/Message/${id}/read`
  );
  return data;
}

export async function deleteMessage(id: string): Promise<void> {
  await apiClient.delete(`/Message/${id}`);
}
