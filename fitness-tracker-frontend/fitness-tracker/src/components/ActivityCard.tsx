import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Flame, Timer, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration, humanizeActivityType } from "@/lib/utils";
import type { ActivityResponse } from "@/types";

const typeTone: Record<string, "ember" | "tide"> = {
  RUNNING: "ember",
  HIIT: "ember",
  CARDIO: "ember",
  CYCLING: "ember",
  WEIGHT_TRAINING: "ember",
  YOGA: "tide",
  STRETCHING: "tide",
  WALKING: "tide",
  SWIMMING: "tide",
  OTHER: "tide",
};

export function ActivityCard({ activity, index = 0 }: { activity: ActivityResponse; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <Link to={`/activities/${activity.id}`}>
        <Card className="p-4 flex items-center justify-between hover:border-ember/40 hover:shadow-md transition-all group">
          <div className="flex items-center gap-4 min-w-0">
            <Badge tone={typeTone[activity.type] ?? "neutral"}>{humanizeActivityType(activity.type)}</Badge>
            <div className="min-w-0">
              <p className="font-medium truncate">{format(new Date(activity.startTime), "MMM d, yyyy · h:mm a")}</p>
              <div className="flex items-center gap-3 text-sm text-ink-400 mt-0.5">
                <span className="flex items-center gap-1">
                  <Timer className="h-3.5 w-3.5" /> {formatDuration(activity.duration)}
                </span>
                <span className="flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5" /> {activity.calloriesBurned} cal
                </span>
              </div>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-ink-300 group-hover:text-ember group-hover:translate-x-0.5 transition-all shrink-0" />
        </Card>
      </Link>
    </motion.div>
  );
}
