"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ConversationList } from "@/components/messages/ConversationList";
import { ChatArea } from "@/components/messages/ChatArea";
import { Conversation } from "@/lib/types";
import { useGlobalSignalRMessages } from "@/lib/hooks/useSignalRMessages";
import { usePresenceBulk } from "@/lib/providers/PresenceProvider";

interface MessagesViewProps {
  conversations: Conversation[];
}

export function MessagesView({ conversations }: MessagesViewProps) {
  // Global listener: keeps messages + conversations caches in sync for ALL
  // conversations, not just the active one.
  useGlobalSignalRMessages();

  // Bulk-prefetch presence for every conversation participant so online dots
  // appear without each row making its own request.
  const participantIds = useMemo(
    () => conversations.map((c) => c.participant.id),
    [conversations]
  );
  usePresenceBulk(participantIds);

  const searchParams = useSearchParams();
  const conversationParam = searchParams.get("conversation");

  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(conversationParam ?? conversations[0]?.id ?? null);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? null;

  return (
    <div className="flex">
      <ConversationList
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={setActiveConversationId}
      />
      <ChatArea conversation={activeConversation} />
    </div>
  );
}
