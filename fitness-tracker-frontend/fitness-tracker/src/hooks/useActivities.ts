import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { activityApi } from "@/api/activityApi";
import type { ActivityRequest } from "@/types";
import { toast } from "sonner";

export function useUserActivities(userId: string | undefined) {
  return useQuery({
    queryKey: ["activities", "user", userId],
    queryFn: () => activityApi.listByUser(userId as string),
    enabled: Boolean(userId),
  });
}

export function useActivity(activityId: string | undefined) {
  return useQuery({
    queryKey: ["activities", activityId],
    queryFn: () => activityApi.getById(activityId as string),
    enabled: Boolean(activityId),
  });
}

export function useLogActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ActivityRequest) => activityApi.create(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["activities", "user", data.userId] });
      toast.success("Activity logged. AI feedback is on its way.");
    },
    onError: (error: { message?: string }) => {
      toast.error(error?.message || "Couldn't log that activity.");
    },
  });
}
