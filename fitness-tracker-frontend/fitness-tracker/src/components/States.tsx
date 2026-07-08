import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-100 dark:bg-ink-700 mb-4">
        <Icon className="h-6 w-6 text-ink-400" />
      </div>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="text-sm text-ink-400 mt-1 max-w-sm">{description}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="mt-5">
          <Button>{actionLabel}</Button>
        </Link>
      )}
    </motion.div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ember-50 dark:bg-ember-900/30 mb-4">
        <AlertTriangle className="h-6 w-6 text-ember-600" />
      </div>
      <h3 className="font-display text-lg font-semibold">That didn't load</h3>
      <p className="text-sm text-ink-400 mt-1 max-w-sm">{message}</p>
      {onRetry && (
        <Button variant="outline" className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </motion.div>
  );
}
