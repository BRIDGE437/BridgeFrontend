import apiClient from "./client";
import type {
  ApiPaginatedWrapper,
  PaginatedResponse,
  BackendConnectionDto,
  BackendMessageDto,
} from "@/lib/types/api.types";

interface ConnectionFilters {
  senderId?: string;
  receiverId?: string;
  status?: number;
  page?: number;
  size?: number;
}

export async function getConnections(
  filters: ConnectionFilters = {}
): Promise<PaginatedResponse<BackendConnectionDto>> {
  const { data } = await apiClient.get<ApiPaginatedWrapper<BackendConnectionDto>>(
    "/Connection",
    { params: filters }
  );
  return data.data;
}

export async function getConnectionById(
  id: string
): Promise<BackendConnectionDto> {
  const { data } = await apiClient.get<BackendConnectionDto>(
    `/Connection/${id}`
  );
  return data;
}

export async function createConnection(body: {
  senderId: string;
  receiverId: string;
  intentId: string;
  note?: string;
}): Promise<BackendConnectionDto> {
  const { data } = await apiClient.post<BackendConnectionDto>(
    "/Connection",
    body
  );
  return data;
}

export async function acceptConnection(
  id: string
): Promise<BackendConnectionDto> {
  const { data } = await apiClient.put<BackendConnectionDto>(
    `/Connection/${id}/accept`
  );
  return data;
}

export async function rejectConnection(
  id: string
): Promise<BackendConnectionDto> {
  const { data } = await apiClient.put<BackendConnectionDto>(
    `/Connection/${id}/reject`
  );
  return data;
}

export async function deleteConnection(id: string): Promise<void> {
  await apiClient.delete(`/Connection/${id}`);
}

export async function getMessagesByConnection(
  connectionId: string,
  page = 1,
  size = 50
): Promise<PaginatedResponse<BackendMessageDto>> {
  const { data } = await apiClient.get<ApiPaginatedWrapper<BackendMessageDto>>(
    `/Connection/${connectionId}/messages`,
    { params: { page, size } }
  );
  return data.data;
}
