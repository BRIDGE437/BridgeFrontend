import type { User } from "@/lib/types";
import type { BackendUserProfileDto } from "@/lib/types/api.types";
import { getFullName } from "@/lib/utils";

export function transformUser(
  profileDto: BackendUserProfileDto,
  connectionCount: number = 0
): User {
  return {
    id: profileDto.userId,
    name: getFullName(profileDto.name, profileDto.surname),
    title: profileDto.title ?? "",
    avatar: profileDto.profileImage ?? null,
    connections: connectionCount,
    profileViews: 0,
  };
}
