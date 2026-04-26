import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as profilesApi from "@/lib/api/profiles.api";
import * as usersApi from "@/lib/api/users.api";
import * as connectionsApi from "@/lib/api/connections.api";
import { transformProfile } from "@/lib/transformers/profile.transformer";
import { transformUser } from "@/lib/transformers/user.transformer";
import { useAuth } from "@/lib/providers/AuthProvider";
import type { UserProfile, User } from "@/lib/types";

export function useProfile(userId: string | undefined) {
  return useQuery({
    queryKey: ["profile", userId],
    queryFn: async (): Promise<UserProfile | null> => {
      if (!userId) return null;
      try {
        const [profileDto, userDto, intents] = await Promise.all([
          profilesApi.getProfileByUserId(userId),
          usersApi.getUserById(userId).catch(() => null),
          usersApi.getUserIntents(userId).catch(() => []),
        ]);

        // Count accepted connections
        const [sentConnections, receivedConnections] = await Promise.all([
          connectionsApi
            .getConnections({ senderId: userId, status: 1, page: 1, size: 1 })
            .catch(() => ({ totalCount: 0 })),
          connectionsApi
            .getConnections({ receiverId: userId, status: 1, page: 1, size: 1 })
            .catch(() => ({ totalCount: 0 })),
        ]);
        const connectionCount =
          sentConnections.totalCount + receivedConnections.totalCount;

        return transformProfile(profileDto, userDto, intents, connectionCount);
      } catch {
        return null;
      }
    },
    enabled: !!userId,
  });
}

export function useCurrentUserProfile() {
  const { user } = useAuth();
  return useProfile(user?.id);
}

export function useCurrentUser() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["currentUser", user?.id],
    queryFn: async (): Promise<User | null> => {
      if (!user?.id) return null;
      try {
        const profileDto = await profilesApi.getProfileByUserId(user.id);
        return transformUser(profileDto);
      } catch {
        return null;
      }
    },
    enabled: !!user?.id,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: {
        name?: string;
        surname?: string;
        title?: string;
        bio?: string;
        location?: string;
        profileImage?: string;
        phoneNumber?: string;
        linkedInUrl?: string;
        gitHubUrl?: string;
        websiteUrl?: string;
      };
    }) => profilesApi.updateProfile(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    },
  });
}
