import type { UserProfile } from "@/lib/types";
import type {
  BackendUserProfileDto,
  BackendUserDto,
  BackendIntentDto,
} from "@/lib/types/api.types";
import { getFullName, getRoleLabel } from "@/lib/utils";

export function transformProfile(
  profileDto: BackendUserProfileDto,
  userDto: BackendUserDto | null,
  intents: BackendIntentDto[],
  connectionCount: number
): UserProfile {
  return {
    id: profileDto.id,
    userId: profileDto.userId,
    name: profileDto.name ?? "",
    surname: profileDto.surname ?? "",
    title: profileDto.title ?? "",
    bio: profileDto.bio ?? "",
    location: profileDto.location ?? "",
    profileImage: profileDto.profileImage ?? null,
    phoneNumber: profileDto.phoneNumber ?? undefined,
    linkedInUrl: profileDto.linkedInUrl ?? undefined,
    gitHubUrl: profileDto.gitHubUrl ?? undefined,
    websiteUrl: profileDto.websiteUrl ?? undefined,
    role: userDto ? getRoleLabel(userDto.role) : "talent",
    intents: intents.map((i) => i.title),
    connections: connectionCount,
    profileViews: 0,
  };
}

export function transformProfileToDisplayName(
  profileDto: BackendUserProfileDto
): string {
  return getFullName(profileDto.name, profileDto.surname);
}
