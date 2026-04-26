"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSignalR } from "@/lib/providers/SignalRProvider";
import { useAuth } from "@/lib/providers/AuthProvider";
import type { Conversation, Message } from "@/lib/types";
import { formatMessageTime, formatMessageDate, formatTimeAgo } from "@/lib/utils";

interface SignalRMessagePayload {
  id: string;
  connectionId: string;
  senderId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

/**
 * Global listener for incoming chat messages. Mount once at the messaging
 * page root so messages arriving for non-active conversations still update
 * caches (messages cache + conversation list lastMessage/unreadCount).
 */
export function useGlobalSignalRMessages() {
  const { getChatHub, isConnected } = useSignalR();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    const hub = getChatHub();
    if (!hub || !user?.id) return;

    const handler = (payload: SignalRMessagePayload) => {
      const newMessage: Message = {
        id: payload.id,
        senderId: payload.senderId,
        content: payload.content,
        timestamp: formatMessageTime(payload.createdAt),
        date: formatMessageDate(payload.createdAt),
        isRead: payload.isRead,
      };

      // 1) Append to the messages cache for that connection (if cached)
      queryClient.setQueryData<Message[]>(
        ["messages", payload.connectionId],
        (old) => {
          if (!old) return old;
          // Avoid duplicates if REST response arrived first
          if (old.some((m) => m.id === newMessage.id)) return old;
          return [...old, newMessage];
        }
      );

      // 2) Patch the conversations list: update lastMessage and increment
      //    unreadCount when the message is not from the current user.
      queryClient.setQueryData<Conversation[]>(
        ["conversations", user.id],
        (old) => {
          if (!old) return old;
          const isIncoming = payload.senderId !== user.id;
          let matched = false;
          const updated = old.map((conv) => {
            if (conv.id !== payload.connectionId) return conv;
            matched = true;
            return {
              ...conv,
              lastMessage: payload.content,
              lastMessageTime: formatTimeAgo(payload.createdAt),
              unreadCount: isIncoming ? conv.unreadCount + 1 : conv.unreadCount,
              messages: conv.messages.some((m) => m.id === newMessage.id)
                ? conv.messages
                : [...conv.messages, newMessage],
            };
          });
          // If conversation wasn't in cache (new connection), fall back to refetch
          if (!matched) {
            queryClient.invalidateQueries({ queryKey: ["conversations"] });
            return old;
          }
          // Bubble the updated conversation to the top
          return updated.sort((a, b) => {
            if (a.id === payload.connectionId) return -1;
            if (b.id === payload.connectionId) return 1;
            return 0;
          });
        }
      );
    };

    hub.on("ReceiveMessage", handler);

    return () => {
      hub.off("ReceiveMessage", handler);
    };
  }, [getChatHub, user?.id, queryClient, isConnected]);
}

/**
 * Joins/leaves the `connection:{id}` SignalR group for the currently active
 * chat. Used for scoped broadcasts like typing indicators.
 */
export function useChatConnectionGroup(connectionId?: string) {
  const { getChatHub, isConnected } = useSignalR();

  useEffect(() => {
    const hub = getChatHub();
    if (!hub || !connectionId) return;

    let joined = false;
    hub
      .invoke("JoinConnection", connectionId)
      .then(() => {
        joined = true;
      })
      .catch(console.error);

    return () => {
      if (joined) {
        hub.invoke("LeaveConnection", connectionId).catch(console.error);
      }
    };
  }, [getChatHub, connectionId, isConnected]);
}
