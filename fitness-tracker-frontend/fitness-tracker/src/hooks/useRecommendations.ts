import { useQuery } from "@tanstack/react-query";
import { recommendationApi } from "@/api/recommendationApi";

export function useUserRecommendations(userId: string | undefined) {
  return useQuery({
    queryKey: ["recommendations", "user", userId],
    queryFn: () => recommendationApi.listByUser(userId as string),
    enabled: Boolean(userId),
  });
}

export function useActivityRecommendation(activityId: string | undefined) {
  return useQuery({
    queryKey: ["recommendations", "activity", activityId],
    queryFn: () => recommendationApi.getByActivity(activityId as string),
    enabled: Boolean(activityId),
    retry: 2, // the AI worker may still be processing the Kafka event
    retryDelay: 4000,
  });
}
