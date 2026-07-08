import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats minutes as "1h 12m" / "45m" for display. */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/** Turns "WEIGHT_TRAINING" into "Weight Training". */
export function humanizeActivityType(type: string): string {
  return type
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Activities where distance/pace metrics make sense — movement from one place to another. */
const MOTION_ACTIVITY_TYPES = ["RUNNING", "WALKING", "CYCLING", "SWIMMING"];

export function isMotionActivity(type: string): boolean {
  return MOTION_ACTIVITY_TYPES.includes(type);
}