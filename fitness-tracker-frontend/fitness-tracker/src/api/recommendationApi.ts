import axiosClient from "./axiosClient";
import type { Recommendation } from "@/types";

export const recommendationApi = {
  /** GET /api/recomendations/user/{userId} */
  listByUser: async (userId: string): Promise<Recommendation[]> => {
    const { data } = await axiosClient.get<Recommendation[]>(`/recomendations/user/${userId}`);
    return data;
  },

  /** GET /api/recomendations/activity/{activityId} — may 404 if the AI worker hasn't finished yet. */
  getByActivity: async (activityId: string): Promise<Recommendation> => {
    const { data } = await axiosClient.get<Recommendation>(`/recomendations/activity/${activityId}`);
    return data;
  },
};
