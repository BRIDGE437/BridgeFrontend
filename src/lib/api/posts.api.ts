import apiClient from "./client";
import type {
  ApiPaginatedWrapper,
  PaginatedResponse,
  BackendPostDto,
} from "@/lib/types/api.types";

export async function getPosts(
  page = 1,
  size = 10
): Promise<PaginatedResponse<BackendPostDto>> {
  const { data } = await apiClient.get<ApiPaginatedWrapper<BackendPostDto>>(
    "/Post",
    { params: { page, size } }
  );
  return data.data;
}

export async function getPostById(id: string): Promise<BackendPostDto> {
  const { data } = await apiClient.get<BackendPostDto>(`/Post/${id}`);
  return data;
}

export async function createPost(
  userId: string,
  content: string,
  imageUrl?: string
): Promise<BackendPostDto> {
  const { data } = await apiClient.post<BackendPostDto>("/Post", {
    userId,
    content,
    imageUrl,
  });
  return data;
}

export async function updatePost(
  id: string,
  body: { content?: string; imageUrl?: string }
): Promise<BackendPostDto> {
  const { data } = await apiClient.put<BackendPostDto>(`/Post/${id}`, body);
  return data;
}

export async function deletePost(id: string): Promise<void> {
  await apiClient.delete(`/Post/${id}`);
}

export async function likePost(
  postId: string,
  userId: string
): Promise<void> {
  await apiClient.post(`/Post/${postId}/like`, { userId });
}

export async function unlikePost(
  postId: string,
  userId: string
): Promise<void> {
  await apiClient.delete(`/Post/${postId}/like/${userId}`);
}
