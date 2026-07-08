import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Sparkles, ChevronRight } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useUserRecommendations } from "@/hooks/useRecommendations";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, ErrorState } from "@/components/States";
import { humanizeActivityType } from "@/lib/utils";

export function RecommendationsPage() {
  const keyCloakId = useAuthStore((s) => s.keyCloakId);
  const { data: profile } = useUserProfile(keyCloakId ?? undefined);
  // const { data: recommendations, isLoading, isError, refetch } = useUserRecommendations(profile?.id);
  const { data: recommendations, isLoading, isError, refetch } = useUserRecommendations(keyCloakId ?? undefined);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">AI Coach</h1>
        <p className="text-sm text-ink-400 mt-1">Feedback generated after every logged session.</p>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-card" />
          ))}
        </div>
      )}

      {isError && <ErrorState message="Couldn't load your recommendations." onRetry={() => refetch()} />}

      {!isLoading && !isError && (recommendations?.length ?? 0) === 0 && (
        <EmptyState
          icon={Sparkles}
          title="No feedback yet"
          description="Log an activity and check back shortly — analysis runs automatically in the background."
          actionLabel="Log an activity"
          actionTo="/activities/new"
        />
      )}

      {!isLoading && !isError && recommendations && recommendations.length > 0 && (
        <div className="space-y-3">
          {recommendations.map((rec, i) => (
            <motion.div key={rec.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Link to={`/activities/${rec.activityId}`}>
                <Card className="p-5 hover:border-ember/40 hover:shadow-md transition-all group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge tone="ember">{humanizeActivityType(rec.type)}</Badge>
                        <span className="text-xs text-ink-400">{format(new Date(rec.createdAt), "MMM d, yyyy")}</span>
                      </div>
                      <p className="text-sm text-ink-500 dark:text-ink-300 line-clamp-2">{rec.recommendation}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-ink-300 group-hover:text-ember shrink-0 mt-1" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
