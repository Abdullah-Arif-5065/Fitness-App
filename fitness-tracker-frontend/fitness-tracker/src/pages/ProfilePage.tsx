import { motion } from "framer-motion";
import { format } from "date-fns";
import { Mail, Calendar, Fingerprint } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useUserProfile } from "@/hooks/useUserProfile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/States";

export function ProfilePage() {
  const keyCloakId = useAuthStore((s) => s.keyCloakId);
  const { data: profile, isLoading, isError, refetch } = useUserProfile(keyCloakId ?? undefined);

  if (isLoading) {
    return (
      <div className="max-w-lg mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-56 w-full rounded-card" />
      </div>
    );
  }

  if (isError || !profile) {
    return <ErrorState message="Couldn't load your profile." onRetry={() => refetch()} />;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ember text-white font-display text-xl font-semibold">
          {profile.firstName?.[0]}
          {profile.lastName?.[0]}
        </div>
        <div>
          <h1 className="font-display text-xl font-semibold">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-sm text-ink-400">{profile.email}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-ink-400" />
            <span className="text-sm">{profile.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Fingerprint className="h-4 w-4 text-ink-400" />
            <span className="text-sm font-tabular truncate">{profile.keyCloakId}</span>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="h-4 w-4 text-ink-400" />
            <span className="text-sm">Joined {format(new Date(profile.createdAt), "MMMM d, yyyy")}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
