import axiosClient from "./axiosClient";
import type { ActivityRequest, ActivityResponse } from "@/types";

export const activityApi = {
  /** POST /api/activities — log a new activity, fires the Kafka event that triggers AI analysis. */
  create: async (payload: ActivityRequest): Promise<ActivityResponse> => {
    const { data } = await axiosClient.post<ActivityResponse>("/activities", payload);
    return data;
  },

  /** GET /api/activities/user/{userId} — full history, newest first. */
  listByUser: async (userId: string): Promise<ActivityResponse[]> => {
    const { data } = await axiosClient.get<ActivityResponse[]>(`/activities/user/${userId}`);
    return data;
  },

  /** GET /api/activities/{activityId} */
  getById: async (activityId: string): Promise<ActivityResponse> => {
    const { data } = await axiosClient.get<ActivityResponse>(`/activities/${activityId}`);
    return data;
  },
};
