import type { Connection, ConnectionRequest } from "@/lib/types";
import type {
  BackendConnectionDto,
  BackendUserProfileDto,
  BackendUserDto,
} from "@/lib/types/api.types";
import { formatTimeAgo, getFullName, getConnectionRole } from "@/lib/utils";

export function transformAcceptedConnection(
  dto: BackendConnectionDto,
  otherProfile: BackendUserProfileDto | null,
  otherUser: BackendUserDto | null,
  currentUserId: string
): Connection {
  const otherUserId =
    dto.senderId === currentUserId ? dto.receiverId : dto.senderId;
  return {
    id: dto.id,
    userId: otherUserId,
    name: otherProfile
      ? getFullName(otherProfile.name, otherProfile.surname)
      : "Bilinmeyen",
    title: otherProfile?.title ?? "",
    avatar: otherProfile?.profileImage ?? null,
    role: otherUser ? getConnectionRole(otherUser.role) : "professional",
    mutualConnections: 0,
    lastActive: "Yakın zamanda",
    isOnline: false,
    connectedSince: formatTimeAgo(dto.createdAt),
  };
}

export function transformConnectionRequest(
  dto: BackendConnectionDto,
  senderProfile: BackendUserProfileDto | null
): ConnectionRequest {
  return {
    id: dto.id,
    senderId: dto.senderId,
    name: senderProfile
      ? getFullName(senderProfile.name, senderProfile.surname)
      : "Bilinmeyen",
    title: senderProfile?.title ?? "",
    avatar: senderProfile?.profileImage ?? null,
    mutualConnections: 0,
    mutualNames: [],
    timeAgo: formatTimeAgo(dto.createdAt),
    message: dto.note ?? undefined,
  };
}
