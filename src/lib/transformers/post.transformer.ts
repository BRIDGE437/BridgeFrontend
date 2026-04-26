import type { Post } from "@/lib/types";
import type { BackendPostDto, BackendUserProfileDto } from "@/lib/types/api.types";
import { formatTimeAgo, getFullName } from "@/lib/utils";

export function transformPost(
  dto: BackendPostDto,
  authorProfile: BackendUserProfileDto | null
): Post {
  return {
    id: dto.id,
    author: {
      id: dto.userId,
      name: authorProfile
        ? getFullName(authorProfile.name, authorProfile.surname)
        : "Bilinmeyen Kullanıcı",
      title: authorProfile?.title ?? "",
      avatar: authorProfile?.profileImage ?? null,
    },
    content: dto.content ?? "",
    image: dto.imageUrl ?? undefined,
    likes: dto.likeCount,
    comments: dto.commentCount,
    shares: 0,
    timeAgo: formatTimeAgo(dto.createdAt),
    action: "connect",
  };
}
