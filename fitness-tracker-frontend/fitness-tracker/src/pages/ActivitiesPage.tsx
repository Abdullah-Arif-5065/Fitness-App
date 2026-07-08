import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ListChecks } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { format } from "date-fns";
import { useAuthStore } from "@/store/authStore";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useUserActivities } from "@/hooks/useActivities";
import { ActivityCard } from "@/components/ActivityCard";
import { EmptyState, ErrorState } from "@/components/States";
import { Skeleton } from "@/components/ui/skeleton";
import { Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ACTIVITY_TYPES, type ActivityType } from "@/types";
import { humanizeActivityType } from "@/lib/utils";

export function ActivitiesPage() {
  const keyCloakId = useAuthStore((s) => s.keyCloakId);
  const { data: profile } = useUserProfile(keyCloakId ?? undefined);
  // const { data: activities, isLoading, isError, refetch } = useUserActivities(profile?.id);
  const { data: activities, isLoading, isError, refetch } = useUserActivities(keyCloakId ?? undefined);
  const [filter, setFilter] = useState<ActivityType | "ALL">("ALL");

  const filtered = useMemo(() => {
    if (!activities) return [];
    return filter === "ALL" ? activities : activities.filter((a) => a.type === filter);
  }, [activities, filter]);

  const chartData = useMemo(() => {
    if (!activities) return [];
    return [...activities]
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
      .slice(-14)
      .map((a) => ({
        date: format(new Date(a.startTime), "MMM d"),
        calories: a.calloriesBurned,
      }));
  }, [activities]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">History</h1>
          <p className="text-sm text-ink-400 mt-1">Every logged session, newest first.</p>
        </div>
        <Link to="/activities/new">
          <Button>Log activity</Button>
        </Link>
      </div>

      {!isLoading && !isError && chartData.length > 1 && (
        <Card className="p-5">
          <p className="text-sm font-medium text-ink-500 mb-4">Calories burned — last {chartData.length} sessions</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="calGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--ember))" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="rgb(var(--ember))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="rgb(var(--text-muted))" />
              <YAxis tick={{ fontSize: 12 }} stroke="rgb(var(--text-muted))" width={36} />
              <Tooltip
                contentStyle={{
                  background: "rgb(var(--surface))",
                  border: "1px solid rgb(var(--border))",
                  borderRadius: 8,
                  fontSize: 13,
                }}
              />
              <Area type="monotone" dataKey="calories" stroke="rgb(var(--ember))" strokeWidth={2} fill="url(#calGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      )}

      <div className="flex items-center gap-3">
        <Select
          value={filter}
          onChange={(e) => setFilter(e.target.value as ActivityType | "ALL")}
          className="w-56"
        >
          <option value="ALL">All types</option>
          {ACTIVITY_TYPES.map((t) => (
            <option key={t} value={t}>
              {humanizeActivityType(t)}
            </option>
          ))}
        </Select>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-card" />
          ))}
        </div>
      )}

      {isError && <ErrorState message="Couldn't load your activity history." onRetry={() => refetch()} />}

      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          icon={ListChecks}
          title={activities?.length ? "No matches for that filter" : "No activity yet"}
          description={
            activities?.length
              ? "Try a different activity type, or clear the filter."
              : "Log your first workout to start building history here."
          }
          actionLabel={activities?.length ? undefined : "Log your first activity"}
          actionTo={activities?.length ? undefined : "/activities/new"}
        />
      )}

      {!isLoading && !isError && filtered.length > 0 && (
        <div className="space-y-3">
          {filtered.map((a, i) => (
            <ActivityCard key={a.id} activity={a} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
