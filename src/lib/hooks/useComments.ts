import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import * as commentsApi from "@/lib/api/comments.api";
import * as profilesApi from "@/lib/api/profiles.api";
import type {
  BackendPostCommentDto,
  BackendUserProfileDto,
} from "@/lib/types/api.types";

export interface CommentWithAuthor extends BackendPostCommentDto {
  author: {
    id: string;
    name: string;
    title: string;
    profileImage: string | null;
  };
}

const profileCache = new Map<string, BackendUserProfileDto | null>();

async function fetchProfileCached(
  userId: string
): Promise<BackendUserProfileDto | null> {
  if (profileCache.has(userId)) return profileCache.get(userId)!;
  try {
    const profile = await profilesApi.getProfileByUserId(userId);
    profileCache.set(userId, profile);
    return profile;
  } catch {
    profileCache.set(userId, null);
    return null;
  }
}

export function useComments(postId: string | undefined) {
  return useQuery({
    queryKey: ["comments", postId],
    enabled: !!postId,
    queryFn: async (): Promise<CommentWithAuthor[]> => {
      if (!postId) return [];
      const paginated = await commentsApi.getCommentsByPostId(postId, 1, 100);
      const uniqueUserIds = Array.from(
        new Set(paginated.items.map((c) => c.userId))
      );
      await Promise.all(uniqueUserIds.map(fetchProfileCached));
      return paginated.items.map((c) => {
        const p = profileCache.get(c.userId) ?? null;
        const name =
          p && (p.name || p.surname)
            ? `${p.name ?? ""} ${p.surname ?? ""}`.trim()
            : "Kullanıcı";
        return {
          ...c,
          author: {
            id: c.userId,
            name,
            title: p?.title ?? "",
            profileImage: p?.profileImage ?? null,
          },
        };
      });
    },
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: {
      postId: string;
      userId: string;
      commentText: string;
    }) => commentsApi.createComment(body),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.postId],
      });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string; postId: string }) =>
      commentsApi.deleteComment(id),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.postId],
      });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
