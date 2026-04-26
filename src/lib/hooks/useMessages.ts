import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as connectionsApi from "@/lib/api/connections.api";
import * as messagesApi from "@/lib/api/messages.api";
import * as profilesApi from "@/lib/api/profiles.api";
import { transformToConversation } from "@/lib/transformers/message.transformer";
import { useAuth } from "@/lib/providers/AuthProvider";
import type { Conversation, Message } from "@/lib/types";
import { formatMessageTime, formatMessageDate } from "@/lib/utils";

export function useConversations() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["conversations", user?.id],
    queryFn: async (): Promise<Conversation[]> => {
      if (!user?.id) return [];

      // Get all accepted connections
      const [sentResult, receivedResult] = await Promise.all([
        connectionsApi.getConnections({
          senderId: user.id,
          status: 1,
          page: 1,
          size: 100,
        }),
        connectionsApi.getConnections({
          receiverId: user.id,
          status: 1,
          page: 1,
          size: 100,
        }),
      ]);

      const allConnections = [...sentResult.items, ...receivedResult.items];

      // For each connection, get latest messages and other user's profile
      const conversations = await Promise.all(
        allConnections.map(async (connection) => {
          const otherUserId =
            connection.senderId === user.id
              ? connection.receiverId
              : connection.senderId;

          const [messagesResult, otherProfile] = await Promise.all([
            connectionsApi
              .getMessagesByConnection(connection.id, 1, 50)
              .catch(() => ({ items: [] })),
            profilesApi.getProfileByUserId(otherUserId).catch(() => null),
          ]);

          return transformToConversation(
            connection,
            otherProfile,
            messagesResult.items,
            user.id
          );
        })
      );

      // Sort by last message time (most recent first)
      return conversations.sort((a, b) => {
        if (!a.lastMessage) return 1;
        if (!b.lastMessage) return -1;
        return 0;
      });
    },
    enabled: !!user?.id,
  });
}

export function useConversationMessages(connectionId: string | undefined) {
  return useQuery({
    queryKey: ["messages", connectionId],
    queryFn: async (): Promise<Message[]> => {
      if (!connectionId) return [];

      const result = await messagesApi.getMessages(connectionId, 1, 100);

      return result.items
        .sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )
        .map((dto) => ({
          id: dto.id,
          senderId: dto.senderId,
          content: dto.content,
          timestamp: formatMessageTime(dto.createdAt),
          date: formatMessageDate(dto.createdAt),
          isRead: dto.isRead,
        }));
    },
    enabled: !!connectionId,
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: {
      connectionId: string;
      senderId: string;
      content: string;
    }) => messagesApi.createMessage(body),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", variables.connectionId],
      });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (messageId: string) => messagesApi.markAsRead(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}
