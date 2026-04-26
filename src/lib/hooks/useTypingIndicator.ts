"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useSignalR } from "@/lib/providers/SignalRProvider";
import { useAuth } from "@/lib/providers/AuthProvider";

export function useTypingIndicator(connectionId?: string) {
  const { getChatHub, isConnected } = useSignalR();
  const { user } = useAuth();
  const [typingUserId, setTypingUserId] = useState<string | null>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const lastSentRef = useRef(0);

  // Listen for typing events from other users
  useEffect(() => {
    const hub = getChatHub();
    if (!hub || !connectionId) return;

    const handler = (userId: string, isTyping: boolean) => {
      if (userId === user?.id) return;

      if (isTyping) {
        setTypingUserId(userId);
        // Auto-clear after 3 seconds if no update
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(() => {
          setTypingUserId(null);
        }, 3000);
      } else {
        setTypingUserId(null);
        clearTimeout(typingTimeoutRef.current);
      }
    };

    hub.on("UserTyping", handler);

    return () => {
      hub.off("UserTyping", handler);
      clearTimeout(typingTimeoutRef.current);
    };
  }, [getChatHub, connectionId, user?.id, isConnected]);

  // Send typing indicator (throttled to once per second)
  const sendTyping = useCallback(
    (isTyping: boolean) => {
      const hub = getChatHub();
      if (!hub || !connectionId) return;

      const now = Date.now();
      if (isTyping && now - lastSentRef.current < 1000) return;
      lastSentRef.current = now;

      hub.invoke("UserTyping", connectionId, isTyping).catch(console.error);
    },
    [getChatHub, connectionId]
  );

  return { typingUserId, sendTyping };
}
