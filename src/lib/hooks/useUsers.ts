import { useQuery } from "@tanstack/react-query";
import * as usersApi from "@/lib/api/users.api";
import type { BackendUserDto, BackendIntentDto } from "@/lib/types/api.types";

export function useUser(id: string | undefined) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: async (): Promise<BackendUserDto | null> => {
      if (!id) return null;
      try {
        return await usersApi.getUserById(id);
      } catch {
        return null;
      }
    },
    enabled: !!id,
  });
}

export function useUserIntents(userId: string | undefined) {
  return useQuery({
    queryKey: ["userIntents", userId],
    queryFn: async (): Promise<BackendIntentDto[]> => {
      if (!userId) return [];
      try {
        return await usersApi.getUserIntents(userId);
      } catch {
        return [];
      }
    },
    enabled: !!userId,
  });
}
