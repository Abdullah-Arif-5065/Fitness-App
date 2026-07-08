import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "ember" | "tide" | "neutral";

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  const toneClasses: Record<Tone, string> = {
    ember: "bg-ember-50 text-ember-700 dark:bg-ember-900/30 dark:text-ember-200",
    tide: "bg-tide-50 text-tide-700 dark:bg-tide-900/30 dark:text-tide-200",
    neutral: "bg-ink-100 text-ink-600 dark:bg-ink-700 dark:text-ink-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-medium",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}
