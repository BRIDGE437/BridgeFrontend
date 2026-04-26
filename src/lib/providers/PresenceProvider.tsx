"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSignalR } from "./SignalRProvider";
import * as presenceApi from "@/lib/api/presence.api";

interface PresenceContextType {
  onlineUserIds: ReadonlySet<string>;
  /** Subscribe to receive a bulk-fetch for these user IDs. */
  requestPresence: (userIds: string[]) => void;
}

const PresenceContext = createContext<PresenceContextType | null>(null);

export function PresenceProvider({ children }: { children: ReactNode }) {
  const { getPresenceHub, isConnected } = useSignalR();
  const [onlineUserIds, setOnlineUserIds] = useState<Set<string>>(
    () => new Set()
  );

  // Keep a set of IDs we've already bulk-fetched so we don't re-hit the API
  // every time a consumer component remounts.
  const fetchedIdsRef = useRef<Set<string>>(new Set());
  // IDs pending a bulk fetch, debounced across multiple requestPresence calls
  // in the same tick so a single POST covers all consumers on the page.
  const pendingIdsRef = useRef<Set<string>>(new Set());
  const flushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mutate the state set by producing a new instance so React notices.
  const addOnline = useCallback((userId: string) => {
    setOnlineUserIds((prev) => {
      if (prev.has(userId)) return prev;
      const next = new Set(prev);
      next.add(userId);
      return next;
    });
  }, []);

  const removeOnline = useCallback((userId: string) => {
    setOnlineUserIds((prev) => {
      if (!prev.has(userId)) return prev;
      const next = new Set(prev);
      next.delete(userId);
      return next;
    });
  }, []);

  // Attach PresenceHub listeners as soon as the hub is online.
  useEffect(() => {
    const hub = getPresenceHub();
    if (!hub) return;

    const onlineHandler = (userId: string) => addOnline(userId);
    const offlineHandler = (userId: string) => removeOnline(userId);

    hub.on("UserOnline", onlineHandler);
    hub.on("UserOffline", offlineHandler);

    return () => {
      hub.off("UserOnline", onlineHandler);
      hub.off("UserOffline", offlineHandler);
    };
  }, [getPresenceHub, isConnected, addOnline, removeOnline]);

  // Reset local state when the user logs out / hubs disconnect.
  useEffect(() => {
    if (!isConnected) {
      setOnlineUserIds(new Set());
      fetchedIdsRef.current = new Set();
      pendingIdsRef.current = new Set();
      if (flushTimerRef.current) {
        clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
    }
  }, [isConnected]);

  const requestPresence = useCallback(
    (userIds: string[]) => {
      if (!userIds.length) return;

      let queued = false;
      for (const id of userIds) {
        if (!id) continue;
        if (fetchedIdsRef.current.has(id)) continue;
        if (pendingIdsRef.current.has(id)) continue;
        pendingIdsRef.current.add(id);
        queued = true;
      }
      if (!queued) return;

      if (flushTimerRef.current) return;

      flushTimerRef.current = setTimeout(async () => {
        flushTimerRef.current = null;
        const idsToFetch = Array.from(pendingIdsRef.current);
        pendingIdsRef.current = new Set();
        if (idsToFetch.length === 0) return;

        try {
          const { statuses } = await presenceApi.getOnlineStatuses(idsToFetch);
          setOnlineUserIds((prev) => {
            const next = new Set(prev);
            for (const [id, isOnline] of Object.entries(statuses)) {
              if (isOnline) next.add(id);
              else next.delete(id);
            }
            return next;
          });
          for (const id of idsToFetch) fetchedIdsRef.current.add(id);
        } catch (err) {
          console.error("[Presence] bulk fetch failed", err);
        }
      }, 50);
    },
    []
  );

  const value = useMemo<PresenceContextType>(
    () => ({ onlineUserIds, requestPresence }),
    [onlineUserIds, requestPresence]
  );

  return (
    <PresenceContext.Provider value={value}>{children}</PresenceContext.Provider>
  );
}

export function usePresence(): PresenceContextType {
  const ctx = useContext(PresenceContext);
  if (!ctx) {
    throw new Error("usePresence must be used within a PresenceProvider");
  }
  return ctx;
}

/** True when the given user is currently online. */
export function useIsUserOnline(userId: string | undefined): boolean {
  const { onlineUserIds, requestPresence } = usePresence();

  useEffect(() => {
    if (userId) requestPresence([userId]);
  }, [userId, requestPresence]);

  return userId ? onlineUserIds.has(userId) : false;
}

/**
 * Requests initial presence for a batch of user IDs and returns a
 * `Set<string>` of the online ones. Real-time updates from SignalR are
 * reflected automatically.
 */
export function usePresenceBulk(userIds: string[]): ReadonlySet<string> {
  const { onlineUserIds, requestPresence } = usePresence();

  // Join the array into a stable dependency key so the effect doesn't
  // re-fire on every render of the parent list.
  const key = userIds.join(",");

  useEffect(() => {
    if (userIds.length > 0) requestPresence(userIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, requestPresence]);

  return onlineUserIds;
}
