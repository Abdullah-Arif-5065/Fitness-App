import axiosClient from "./axiosClient";
import type { UserProfile } from "@/types";

// The backend serializes the primary key as "Id" (capital I) rather than
// the usual "id" — this shape matches that exactly, then gets normalized
// below so the rest of the app can just use lowercase `id` everywhere.
interface RawUserProfile {
  Id: string;
  firstName: string;
  lastName: string;
  email: string;
  keyCloakId: string;
  createdAt: string;
  updatedAt: string;
}

export const userApi = {
  /** GET /api/users/keycloak/{keyCloakId} — profile lookup by the Keycloak subject ID. */
  getProfileByKeycloakId: async (keyCloakId: string): Promise<UserProfile> => {
    const { data } = await axiosClient.get<RawUserProfile>(`/users/keycloak/${keyCloakId}`);
    return {
      id: data.Id,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      keyCloakId: data.keyCloakId,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  },
};