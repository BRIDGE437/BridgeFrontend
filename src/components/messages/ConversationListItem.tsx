"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Conversation } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useIsUserOnline } from "@/lib/providers/PresenceProvider";

interface ConversationListItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}

export function ConversationListItem({
  conversation,
  isActive,
  onClick,
}: ConversationListItemProps) {
  const { participant, lastMessage, lastMessageTime, unreadCount, matchPercentage } =
    conversation;
  const isOnline = useIsUserOnline(participant.id);

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
        isActive
          ? "bg-bridge-orange/8 border border-bridge-orange/15"
          : "hover:bg-bridge-cream border border-transparent"
      )}
    >
      <div
        className="relative shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <Avatar name={participant.name} size="md" userId={participant.id} />
        {isOnline && (
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <Link
            href={`/profil/${participant.id}`}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "text-sm truncate hover:underline",
              unreadCount > 0
                ? "font-bold text-bridge-dark"
                : "font-medium text-bridge-dark/80"
            )}
          >
            {participant.name}
          </Link>
          <span className="text-[11px] text-bridge-muted shrink-0 ml-2">
            {lastMessageTime}
          </span>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <p
            className={cn(
              "text-xs truncate",
              unreadCount > 0
                ? "text-bridge-dark font-medium"
                : "text-bridge-muted"
            )}
          >
            {lastMessage}
          </p>
          {unreadCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-bridge-orange text-white text-[10px] font-bold flex items-center justify-center shrink-0 ml-2">
              {unreadCount}
            </span>
          )}
        </div>
        {matchPercentage && (
          <span className="text-[10px] text-bridge-orange font-semibold mt-1 inline-block">
            %{matchPercentage} Eşleşme
          </span>
        )}
      </div>
    </button>
  );
}
