"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { signalRManager } from "@/lib/signalr/connection-manager";
import { useAuth } from "./AuthProvider";
import type { HubConnection } from "@microsoft/signalr";

interface SignalRContextType {
  getChatHub: () => HubConnection | undefined;
  getNotificationHub: () => HubConnection | undefined;
  getPresenceHub: () => HubConnection | undefined;

  isConnected: boolean;
}

const SignalRContext = createContext<SignalRContextType | null>(null);

export function SignalRProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const connectedRef = useRef(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (isAuthenticated && !connectedRef.current) {
      signalRManager.setTokenAccessor(
        () => localStorage.getItem("bridge_access_token")
      );
      connectedRef.current = true;
      signalRManager
        .startAll()
        .then(() => {
          setIsConnected(true);
        })
        .catch((err) => {
          console.error("[SignalR] Failed to start connections", err);
          connectedRef.current = false;
          setIsConnected(false);
        });
    }

    if (!isAuthenticated && connectedRef.current) {
      connectedRef.current = false;
      setIsConnected(false);
      signalRManager.stopAll();
    }

    return () => {
      if (connectedRef.current) {
        connectedRef.current = false;
        setIsConnected(false);
        signalRManager.stopAll();
      }
    };
  }, [isAuthenticated]);

  const value: SignalRContextType = {
    getChatHub: () => signalRManager.getConnection("chat"),
    getNotificationHub: () => signalRManager.getConnection("notifications"),
    getPresenceHub: () => signalRManager.getConnection("presence"),
    isConnected,
  };

  return (
    <SignalRContext.Provider value={value}>{children}</SignalRContext.Provider>
  );
}

export function useSignalR(): SignalRContextType {
  const context = useContext(SignalRContext);
  if (!context) {
    throw new Error("useSignalR must be used within a SignalRProvider");
  }
  return context;
}
