import { useQuery } from "@tanstack/react-query";
import { userApi } from "@/api/userApi";

export function useUserProfile(keyCloakId: string | undefined) {
  return useQuery({
    queryKey: ["profile", keyCloakId],
    queryFn: () => userApi.getProfileByKeycloakId(keyCloakId as string),
    enabled: Boolean(keyCloakId),
    staleTime: 5 * 60 * 1000,
  });
}
