import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import * as postsApi from "@/lib/api/posts.api";
import * as profilesApi from "@/lib/api/profiles.api";
import { transformPost } from "@/lib/transformers/post.transformer";
import type { Post } from "@/lib/types";
import type { BackendUserProfileDto } from "@/lib/types/api.types";

const profileCache = new Map<string, BackendUserProfileDto | null>();

async function fetchProfileCached(
  userId: string
): Promise<BackendUserProfileDto | null> {
  if (profileCache.has(userId)) {
    return profileCache.get(userId)!;
  }
  try {
    const profile = await profilesApi.getProfileByUserId(userId);
    profileCache.set(userId, profile);
    return profile;
  } catch {
    profileCache.set(userId, null);
    return null;
  }
}

export function usePosts(page = 1, size = 10) {
  return useQuery({
    queryKey: ["posts", page, size],
    queryFn: async () => {
      const paginated = await postsApi.getPosts(page, size);

      const uniqueUserIds = Array.from(new Set(paginated.items.map((p) => p.userId)));
      await Promise.all(uniqueUserIds.map(fetchProfileCached));

      const posts: Post[] = paginated.items.map((dto) => {
        const authorProfile = profileCache.get(dto.userId) ?? null;
        return transformPost(dto, authorProfile);
      });

      return {
        posts,
        totalCount: paginated.totalCount,
        totalPages: paginated.totalPages,
        hasNext: paginated.hasNext,
        hasPrevious: paginated.hasPrevious,
        page: paginated.page,
      };
    },
  });
}

export function usePostsByUserId(userId: string | undefined) {
  return useQuery({
    queryKey: ["posts", "user", userId],
    queryFn: async () => {
      if (!userId) return { posts: [] };
      // Fetch all posts and filter by userId client-side
      const paginated = await postsApi.getPosts(1, 100);
      const userPosts = paginated.items.filter((p) => p.userId === userId);
      const profile = await fetchProfileCached(userId);
      const posts = userPosts.map((dto) => transformPost(dto, profile));
      return { posts };
    },
    enabled: !!userId,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      content,
      imageUrl,
    }: {
      userId: string;
      content: string;
      imageUrl?: string;
    }) => postsApi.createPost(userId, content, imageUrl),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useLikePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      postId,
      userId,
    }: {
      postId: string;
      userId: string;
    }) => postsApi.likePost(postId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useUnlikePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      postId,
      userId,
    }: {
      postId: string;
      userId: string;
    }) => postsApi.unlikePost(postId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => postsApi.deletePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
