import apiClient from "./client";
import type {
  ApiPaginatedWrapper,
  PaginatedResponse,
  BackendPostCommentDto,
} from "@/lib/types/api.types";

export async function getCommentsByPostId(
  postId: string,
  page = 1,
  size = 20
): Promise<PaginatedResponse<BackendPostCommentDto>> {
  const { data } = await apiClient.get<ApiPaginatedWrapper<BackendPostCommentDto>>(
    "/PostComment",
    { params: { postId, page, size } }
  );
  return data.data;
}

export async function createComment(body: {
  postId: string;
  userId: string;
  commentText: string;
}): Promise<BackendPostCommentDto> {
  const { data } = await apiClient.post<BackendPostCommentDto>(
    "/PostComment",
    body
  );
  return data;
}

export async function deleteComment(id: string): Promise<void> {
  await apiClient.delete(`/PostComment/${id}`);
}
