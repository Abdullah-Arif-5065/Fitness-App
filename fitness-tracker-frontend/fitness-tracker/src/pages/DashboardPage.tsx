import { Flame, Timer, ListChecks, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useUserActivities } from "@/hooks/useActivities";
import { StatCard } from "@/components/StatCard";
import { ActivityCard } from "@/components/ActivityCard";
import { PulseStrip } from "@/components/PulseStrip";
import { EmptyState, ErrorState } from "@/components/States";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/utils";

export function DashboardPage() {
  const keyCloakId = useAuthStore((s) => s.keyCloakId);
  // const { data: profile } = useUserProfile(keyCloakId ?? undefined);
  // const { data: activities, isLoading, isError, refetch } = useUserActivities(profile?.id);
  const { data: activities, isLoading, isError, refetch } = useUserActivities(keyCloakId ?? undefined);

  const totalCalories = activities?.reduce((sum, a) => sum + a.calloriesBurned, 0) ?? 0;
  const totalDuration = activities?.reduce((sum, a) => sum + a.duration, 0) ?? 0;
  const totalSessions = activities?.length ?? 0;
  const avgDuration = totalSessions ? Math.round(totalDuration / totalSessions) : 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-ink-400 mt-1">Your last {Math.min(totalSessions, 12)} sessions, at a glance.</p>
        </div>
        <Link to="/activities/new">
          <Button>Log activity</Button>
        </Link>
      </div>

      <div>
        {isLoading ? (
          <Skeleton className="h-16 w-full rounded-card" />
        ) : (
          <PulseStrip activities={activities ?? []} />
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Sessions logged" value={String(totalSessions)} icon={ListChecks} tone="tide" delay={0} />
        <StatCard label="Calories burned" value={totalCalories.toLocaleString()} icon={Flame} tone="ember" delay={0.05} />
        <StatCard label="Total time" value={formatDuration(totalDuration)} icon={Timer} tone="tide" delay={0.1} />
        <StatCard label="Avg. session" value={formatDuration(avgDuration)} icon={TrendingUp} tone="ember" delay={0.15} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold">Recent activity</h2>
          <Link to="/activities" className="text-sm text-ember-600 hover:underline">
            View all
          </Link>
        </div>

        {isLoading && (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-card" />
            ))}
          </div>
        )}

        {isError && <ErrorState message="Couldn't load your activities." onRetry={() => refetch()} />}

        {!isLoading && !isError && (activities?.length ?? 0) === 0 && (
          <EmptyState
            icon={ListChecks}
            title="No activity yet"
            description="Log your first workout and Pulse will start tracking trends and generating feedback."
            actionLabel="Log your first activity"
            actionTo="/activities/new"
          />
        )}

        {!isLoading && !isError && activities && activities.length > 0 && (
          <div className="space-y-3">
            {activities.slice(0, 5).map((a, i) => (
              <ActivityCard key={a.id} activity={a} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
