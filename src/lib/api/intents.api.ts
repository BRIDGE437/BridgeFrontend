import apiClient from "./client";
import type { BackendIntentDto } from "@/lib/types/api.types";

export async function getAllIntents(): Promise<BackendIntentDto[]> {
  const { data } = await apiClient.get<{ intents: BackendIntentDto[] }>(
    "/Intent"
  );
  return data.intents;
}

export async function getIntentById(id: string): Promise<BackendIntentDto> {
  const { data } = await apiClient.get<BackendIntentDto>(`/Intent/${id}`);
  return data;
}
