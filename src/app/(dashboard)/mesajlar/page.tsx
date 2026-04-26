"use client";

import { MessagesView } from "@/components/messages/MessagesView";
import { useConversations } from "@/lib/hooks/useMessages";

export default function MesajlarPage() {
  const { data: conversations = [], isLoading } = useConversations();

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-64px)]">
        <div className="w-[380px] bg-white border-r border-gray-100 p-4 space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
              <div className="w-12 h-12 rounded-full bg-gray-200" />
              <div className="flex-1 space-y-2">
                <div className="w-24 h-4 bg-gray-200 rounded" />
                <div className="w-40 h-3 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 bg-bridge-cream/30" />
      </div>
    );
  }

  return <MessagesView conversations={conversations} />;
}
