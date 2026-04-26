import type { Conversation, Message } from "@/lib/types";
import type {
  BackendConnectionDto,
  BackendMessageDto,
  BackendUserProfileDto,
} from "@/lib/types/api.types";
import { formatTimeAgo, formatMessageTime, formatMessageDate, getFullName } from "@/lib/utils";

export function transformMessage(dto: BackendMessageDto): Message {
  return {
    id: dto.id,
    senderId: dto.senderId,
    content: dto.content,
    timestamp: formatMessageTime(dto.createdAt),
    date: formatMessageDate(dto.createdAt),
    isRead: dto.isRead,
  };
}

export function transformToConversation(
  connection: BackendConnectionDto,
  otherProfile: BackendUserProfileDto | null,
  messages: BackendMessageDto[],
  currentUserId: string
): Conversation {
  const sortedMessages = [...messages].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
  const lastMsg = sortedMessages[sortedMessages.length - 1];
  const otherUserId =
    connection.senderId === currentUserId
      ? connection.receiverId
      : connection.senderId;

  return {
    id: connection.id,
    participant: {
      id: otherUserId,
      name: otherProfile
        ? getFullName(otherProfile.name, otherProfile.surname)
        : "Bilinmeyen",
      title: otherProfile?.title ?? "",
      avatar: otherProfile?.profileImage ?? null,
    },
    lastMessage: lastMsg?.content ?? "",
    lastMessageTime: lastMsg ? formatTimeAgo(lastMsg.createdAt) : "",
    unreadCount: messages.filter(
      (m) => !m.isRead && m.senderId !== currentUserId
    ).length,
    messages: sortedMessages.map(transformMessage),
  };
}
