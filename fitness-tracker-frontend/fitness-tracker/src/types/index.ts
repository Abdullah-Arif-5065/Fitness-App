// Mirrors com.fitness.userservice.dto.UserResponse
export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  keyCloakId: string;
  createdAt: string;
  updatedAt: string;
}

// Mirrors com.fitness.activityservice.Models.ActivityType
export type ActivityType =
  | "RUNNING"
  | "WALKING"
  | "CYCLING"
  | "SWIMMING"
  | "WEIGHT_TRAINING"
  | "YOGA"
  | "HIIT"
  | "CARDIO"
  | "STRETCHING"
  | "OTHER";

export const ACTIVITY_TYPES: ActivityType[] = [
  "RUNNING",
  "WALKING",
  "CYCLING",
  "SWIMMING",
  "WEIGHT_TRAINING",
  "YOGA",
  "HIIT",
  "CARDIO",
  "STRETCHING",
  "OTHER",
];

// Mirrors com.fitness.activityservice.dto.ActivityRequest
export interface ActivityRequest {
  userId: string;
  type: ActivityType;
  duration: number;
  caloriesBurned: number;
  startTime: string; // ISO datetime
  additionalMetrics?: Record<string, unknown>;
}

// Mirrors com.fitness.activityservice.dto.ActivityResponse
// Note: backend field is "calloriesBurned" (typo preserved from the Java DTO).
export interface ActivityResponse {
  id: string;
  userId: string;
  type: ActivityType;
  duration: number;
  calloriesBurned: number;
  startTime: string;
  additionalMetrics?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

// Mirrors com.fitness.aiservice.model.Recomendation
export interface Recommendation {
  id: string;
  userId: string;
  activityId: string;
  recommendation: string;
  type: string;
  improvements: string[];
  suggestions: string[];
  safety: string[];
  createdAt: string;
}

export interface ApiError {
  message: string;
  status?: number;
}
