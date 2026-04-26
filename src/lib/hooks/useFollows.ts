import { useMutation } from "@tanstack/react-query";
import * as followsApi from "@/lib/api/follows.api";

export function useFollow() {
  return useMutation({
    mutationFn: ({
      followerId,
      followingId,
    }: {
      followerId: string;
      followingId: string;
    }) => followsApi.followUser(followerId, followingId),
  });
}

export function useUnfollow() {
  return useMutation({
    mutationFn: ({
      followerId,
      followingId,
    }: {
      followerId: string;
      followingId: string;
    }) => followsApi.unfollowUser(followerId, followingId),
  });
}
