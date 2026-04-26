"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ConversationListItem } from "@/components/messages/ConversationListItem";
import { Conversation } from "@/lib/types";

interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
}

export function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
}: ConversationListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = conversations.filter(
    (c) =>
      searchQuery === "" ||
      c.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-[350px] border-r border-gray-100 bg-white flex flex-col h-[calc(100vh-64px)] shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-bridge-dark font-display">
          Mesajlar
        </h2>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bridge-muted" />
          <input
            placeholder="Sohbetlerde ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-bridge-cream rounded-full pl-10 pr-4 py-2.5 text-sm outline-none placeholder:text-bridge-muted focus:ring-2 focus:ring-bridge-orange/20"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {filtered.map((conv) => (
          <ConversationListItem
            key={conv.id}
            conversation={conv}
            isActive={conv.id === activeConversationId}
            onClick={() => onSelectConversation(conv.id)}
          />
        ))}
      </div>
    </div>
  );
}
