"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Paperclip, Send, MessageSquare, Loader2 } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { MessageBubble } from "@/components/messages/MessageBubble";
import { useSendMessage, useConversationMessages } from "@/lib/hooks/useMessages";
import { useChatConnectionGroup } from "@/lib/hooks/useSignalRMessages";
import { useTypingIndicator } from "@/lib/hooks/useTypingIndicator";
import { useAuth } from "@/lib/providers/AuthProvider";
import { useIsUserOnline } from "@/lib/providers/PresenceProvider";
import { Conversation, Message } from "@/lib/types";
import { toast } from "sonner";

interface ChatAreaProps {
  conversation: Conversation | null;
}

function groupMessagesByDate(messages: Message[]) {
  const groups: { date: string; messages: Message[] }[] = [];
  for (const msg of messages) {
    const last = groups[groups.length - 1];
    if (last && last.date === msg.date) {
      last.messages.push(msg);
    } else {
      groups.push({ date: msg.date, messages: [msg] });
    }
  }
  return groups;
}

export function ChatArea({ conversation }: ChatAreaProps) {
  const { user } = useAuth();
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sendMessage = useSendMessage();

  // Fetch messages + join the active chat's SignalR group (for typing events).
  // Global ReceiveMessage listener lives in MessagesView to stay mounted even
  // when no conversation is active.
  const { data: liveMessages } = useConversationMessages(conversation?.id);
  useChatConnectionGroup(conversation?.id);
  const { typingUserId, sendTyping } = useTypingIndicator(conversation?.id);
  const isParticipantOnline = useIsUserOnline(conversation?.participant.id);

  // Use live messages if available, otherwise fall back to conversation messages
  const messages = liveMessages ?? conversation?.messages ?? [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-bridge-cream/30 h-[calc(100vh-64px)]">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-bridge-muted/20 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-bridge-dark/40 font-display">
            Bir sohbet seçin
          </h3>
          <p className="text-sm text-bridge-muted mt-1">
            Mesajlaşmaya başlamak için sol panelden bir kişi seçin
          </p>
        </div>
      </div>
    );
  }

  async function handleSend() {
    if (!messageInput.trim() || !user?.id || !conversation) return;

    const content = messageInput.trim();
    setMessageInput("");

    try {
      await sendMessage.mutateAsync({
        connectionId: conversation.id,
        senderId: user.id,
        content,
      });
    } catch {
      toast.error("Mesaj gönderilemedi.");
      setMessageInput(content);
    }
  }

  const grouped = groupMessagesByDate(messages);

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-64px)] bg-bridge-cream/30">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-6 py-3.5 bg-white border-b border-gray-100">
        <div className="relative">
          <Avatar
            name={conversation.participant.name}
            size="md"
            userId={conversation.participant.id}
          />
          {isParticipantOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
          )}
        </div>
        <div>
          <Link
            href={`/profil/${conversation.participant.id}`}
            className="font-semibold text-sm text-bridge-dark hover:underline"
          >
            {conversation.participant.name}
          </Link>
          <p className="text-xs text-bridge-muted">
            {isParticipantOnline ? (
              <span className="text-emerald-600">Çevrimiçi</span>
            ) : (
              conversation.participant.title
            )}
          </p>
        </div>
        {conversation.matchPercentage && (
          <span className="ml-auto text-xs bg-bridge-orange/10 text-bridge-orange font-semibold px-2.5 py-1 rounded-full">
            %{conversation.matchPercentage} Eşleşme
          </span>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {grouped.map((group, gi) => (
          <div key={gi}>
            <div className="flex items-center justify-center my-4">
              <span className="text-[11px] text-bridge-muted bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-100">
                {group.date}
              </span>
            </div>
            <div className="space-y-2.5">
              {group.messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isSent={msg.senderId === user?.id}
                />
              ))}
            </div>
          </div>
        ))}
        {typingUserId && (
          <div className="flex items-center gap-2 px-1 py-1">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-bridge-muted rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 bg-bridge-muted rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 bg-bridge-muted rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
            <span className="text-xs text-bridge-muted">yazıyor...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message input */}
      <div className="px-6 py-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-bridge-cream transition-colors">
            <Paperclip className="w-5 h-5 text-bridge-muted" />
          </button>
          <input
            value={messageInput}
            onChange={(e) => {
              setMessageInput(e.target.value);
              sendTyping(e.target.value.length > 0);
            }}
            placeholder="Bir mesaj yazın..."
            className="flex-1 bg-bridge-cream rounded-full px-5 py-2.5 text-sm outline-none placeholder:text-bridge-muted focus:ring-2 focus:ring-bridge-orange/20 transition-all"
            onKeyDown={(e) => {
              if (e.key === "Enter" && messageInput.trim()) {
                sendTyping(false);
                handleSend();
              }
            }}
          />
          <button
            onClick={handleSend}
            disabled={!messageInput.trim() || sendMessage.isPending}
            className="p-2.5 rounded-full bg-bridge-orange text-white hover:bg-bridge-orange-hover transition-colors shadow-sm disabled:opacity-50"
          >
            {sendMessage.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
