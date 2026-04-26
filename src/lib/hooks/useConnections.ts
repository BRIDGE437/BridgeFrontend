import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as connectionsApi from "@/lib/api/connections.api";
import * as profilesApi from "@/lib/api/profiles.api";
import * as usersApi from "@/lib/api/users.api";
import {
  transformAcceptedConnection,
  transformConnectionRequest,
} from "@/lib/transformers/connection.transformer";
import { useAuth } from "@/lib/providers/AuthProvider";
import type { Connection, ConnectionRequest, NetworkStats } from "@/lib/types";
import type { BackendConnectionDto } from "@/lib/types/api.types";

async function enrichConnection(
  dto: BackendConnectionDto,
  currentUserId: string
): Promise<Connection> {
  const otherUserId =
    dto.senderId === currentUserId ? dto.receiverId : dto.senderId;
  const [otherProfile, otherUser] = await Promise.all([
    profilesApi.getProfileByUserId(otherUserId).catch(() => null),
    usersApi.getUserById(otherUserId).catch(() => null),
  ]);
  return transformAcceptedConnection(dto, otherProfile, otherUser, currentUserId);
}

async function enrichConnectionRequest(
  dto: BackendConnectionDto
): Promise<ConnectionRequest> {
  const senderProfile = await profilesApi
    .getProfileByUserId(dto.senderId)
    .catch(() => null);
  return transformConnectionRequest(dto, senderProfile);
}

export function useMyConnections() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["connections", "accepted", user?.id],
    queryFn: async (): Promise<Connection[]> => {
      if (!user?.id) return [];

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
      const enriched = await Promise.all(
        allConnections.map((dto) => enrichConnection(dto, user.id))
      );
      return enriched;
    },
    enabled: !!user?.id,
  });
}

export function useConnectionsForUser(userId: string | undefined) {
  return useQuery({
    queryKey: ["connections", "accepted", userId],
    queryFn: async (): Promise<Connection[]> => {
      if (!userId) return [];

      const [sentResult, receivedResult] = await Promise.all([
        connectionsApi.getConnections({
          senderId: userId,
          status: 1,
          page: 1,
          size: 100,
        }),
        connectionsApi.getConnections({
          receiverId: userId,
          status: 1,
          page: 1,
          size: 100,
        }),
      ]);

      const allConnections = [...sentResult.items, ...receivedResult.items];
      const enriched = await Promise.all(
        allConnections.map((dto) => enrichConnection(dto, userId))
      );
      return enriched;
    },
    enabled: !!userId,
  });
}

export function usePendingRequests() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["connections", "pending", user?.id],
    queryFn: async (): Promise<ConnectionRequest[]> => {
      if (!user?.id) return [];

      const result = await connectionsApi.getConnections({
        receiverId: user.id,
        status: 0,
        page: 1,
        size: 100,
      });

      const enriched = await Promise.all(
        result.items.map(enrichConnectionRequest)
      );
      return enriched;
    },
    enabled: !!user?.id,
  });
}

export function useNetworkStats() {
  const { data: connections } = useMyConnections();
  const { data: pendingRequests } = usePendingRequests();

  const stats: NetworkStats = {
    totalConnections: connections?.length ?? 0,
    newRequestsThisWeek: pendingRequests?.length ?? 0,
    profileViewsTrend: 0,
    profileViewsCount: 0,
  };

  return stats;
}

export function useAcceptConnection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (connectionId: string) =>
      connectionsApi.acceptConnection(connectionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connections"] });
    },
  });
}

export function useRejectConnection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (connectionId: string) =>
      connectionsApi.rejectConnection(connectionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connections"] });
    },
  });
}

export function useCreateConnection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: {
      senderId: string;
      receiverId: string;
      intentId: string;
      note?: string;
    }) => connectionsApi.createConnection(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connections"] });
    },
  });
}
