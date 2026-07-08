import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "ember" | "tide";
  delay?: number;
}

export function StatCard({ label, value, icon: Icon, tone = "ember", delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
    >
      <Card className="p-5 flex items-start justify-between hover:shadow-md transition-shadow">
        <div>
          <p className="text-sm text-ink-400">{label}</p>
          <p className="font-tabular text-2xl font-semibold mt-1">{value}</p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            tone === "ember" ? "bg-ember-50 dark:bg-ember-900/30" : "bg-tide-50 dark:bg-tide-900/30"
          )}
        >
          <Icon className={cn("h-5 w-5", tone === "ember" ? "text-ember-600" : "text-tide-600")} />
        </div>
      </Card>
    </motion.div>
  );
}
