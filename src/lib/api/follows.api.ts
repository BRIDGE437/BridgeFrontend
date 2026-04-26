import apiClient from "./client";

export async function followUser(
  followerId: string,
  followingId: string
): Promise<void> {
  await apiClient.post("/Follow", { followerId, followingId });
}

export async function unfollowUser(
  followerId: string,
  followingId: string
): Promise<void> {
  await apiClient.delete("/Follow", {
    params: { followerId, followingId },
  });
}
