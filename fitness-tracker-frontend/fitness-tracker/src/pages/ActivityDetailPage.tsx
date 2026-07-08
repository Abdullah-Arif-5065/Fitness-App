import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ArrowLeft, Flame, Timer, Sparkles, ShieldCheck, Lightbulb, TrendingUp } from "lucide-react";
import { useActivity } from "@/hooks/useActivities";
import { useActivityRecommendation } from "@/hooks/useRecommendations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/States";
import { formatDuration, humanizeActivityType } from "@/lib/utils";

export function ActivityDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: activity, isLoading, isError, refetch } = useActivity(id);
  const {
    data: recommendation,
    isLoading: recLoading,
    isError: recError,
  } = useActivityRecommendation(id);

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40 w-full rounded-card" />
        <Skeleton className="h-64 w-full rounded-card" />
      </div>
    );
  }

  if (isError || !activity) {
    return <ErrorState message="Couldn't load this activity." onRetry={() => refetch()} />;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6">
      <Link to="/activities" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ember-600">
        <ArrowLeft className="h-4 w-4" /> Back to history
      </Link>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Badge tone="ember">{humanizeActivityType(activity.type)}</Badge>
          <span className="text-sm text-ink-400">{format(new Date(activity.startTime), "MMM d, yyyy · h:mm a")}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tide-50 dark:bg-tide-900/30">
              <Timer className="h-5 w-5 text-tide-600" />
            </div>
            <div>
              <p className="text-xs text-ink-400">Duration</p>
              <p className="font-tabular font-semibold">{formatDuration(activity.duration)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ember-50 dark:bg-ember-900/30">
              <Flame className="h-5 w-5 text-ember-600" />
            </div>
            <div>
              <p className="text-xs text-ink-400">Calories</p>
              <p className="font-tabular font-semibold">{activity.calloriesBurned}</p>
            </div>
          </div>
        </div>
        {activity.additionalMetrics && Object.keys(activity.additionalMetrics).length > 0 && (
          <div className="mt-4 pt-4 border-t border-ink-100 dark:border-ink-700 flex flex-wrap gap-x-6 gap-y-2">
            {Object.entries(activity.additionalMetrics).map(([key, value]) => (
              <div key={key} className="text-sm">
                <span className="text-ink-400 capitalize">{key.replace(/([A-Z])/g, " $1").trim()}: </span>
                <span className="font-tabular font-medium">{String(value)}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <Sparkles className="h-4 w-4 text-ember-600" />
          <CardTitle>AI coach feedback</CardTitle>
        </CardHeader>
        <CardContent>
          {recLoading && (
            <div className="space-y-3">
              <p className="text-sm text-ink-400">Analyzing your session — this usually takes a few seconds.</p>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          )}

          {recError && !recLoading && (
            <p className="text-sm text-ink-400">
              Feedback isn't ready yet — it's generated asynchronously right after you log a session. Check back in a
              moment.
            </p>
          )}

          {recommendation && (
            <div className="space-y-6">
              <p className="text-sm whitespace-pre-line leading-relaxed">{recommendation.recommendation}</p>

              {recommendation.improvements?.length > 0 && (
                <section>
                  <h4 className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                    <TrendingUp className="h-3.5 w-3.5 text-ember-600" /> Improvements
                  </h4>
                  <ul className="space-y-1.5">
                    {recommendation.improvements.map((item, i) => (
                      <li key={i} className="text-sm text-ink-500 dark:text-ink-300 pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-ember-500">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {recommendation.suggestions?.length > 0 && (
                <section>
                  <h4 className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                    <Lightbulb className="h-3.5 w-3.5 text-tide-600" /> Next workout suggestions
                  </h4>
                  <ul className="space-y-1.5">
                    {recommendation.suggestions.map((item, i) => (
                      <li key={i} className="text-sm text-ink-500 dark:text-ink-300 pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-tide-500">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {recommendation.safety?.length > 0 && (
                <section>
                  <h4 className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-ink-400" /> Safety notes
                  </h4>
                  <ul className="space-y-1.5">
                    {recommendation.safety.map((item, i) => (
                      <li key={i} className="text-sm text-ink-500 dark:text-ink-300 pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-ink-400">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
