import apiClient from "./client";
import type {
  PaginatedResponse,
  BackendUserDto,
  BackendIntentDto,
} from "@/lib/types/api.types";

export async function getAllUsers(
  page = 1,
  size = 10
): Promise<PaginatedResponse<BackendUserDto>> {
  const { data } = await apiClient.get<PaginatedResponse<BackendUserDto>>(
    "/User",
    { params: { page, size } }
  );
  return data;
}

export async function getUserById(id: string): Promise<BackendUserDto> {
  const { data } = await apiClient.get<BackendUserDto>(`/User/${id}`);
  return data;
}

export async function getUserIntents(
  userId: string
): Promise<BackendIntentDto[]> {
  const { data } = await apiClient.get<{ intents: BackendIntentDto[] }>(
    `/User/${userId}/intents`
  );
  return data.intents;
}
