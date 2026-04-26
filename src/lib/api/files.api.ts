import apiClient from "./client";
import type { BackendFileDto } from "@/lib/types/api.types";

export async function uploadFile(
  file: File,
  category: "ProfileImage" | "PostImage" | "Document"
): Promise<BackendFileDto> {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await apiClient.post<BackendFileDto>(
    "/File/upload",
    formData,
    {
      params: { category },
      headers: { "Content-Type": "multipart/form-data" },
    }
  );
  return data;
}

export async function getFile(id: string): Promise<BackendFileDto> {
  const { data } = await apiClient.get<BackendFileDto>(`/File/${id}`);
  return data;
}

export async function deleteFile(id: string): Promise<void> {
  await apiClient.delete(`/File/${id}`);
}
