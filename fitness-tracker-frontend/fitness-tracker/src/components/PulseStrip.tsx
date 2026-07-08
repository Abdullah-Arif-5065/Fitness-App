import { useMemo } from "react";
import { motion } from "framer-motion";
import type { ActivityResponse } from "@/types";

interface PulseStripProps {
  activities: ActivityResponse[];
  className?: string;
}

/**
 * The app's signature visual: a heartbeat-style line built from the user's
 * own last 12 workouts. Spike height maps to calories burned per session, so
 * the line is literally a readout of their effort — not decoration.
 */
export function PulseStrip({ activities, className }: PulseStripProps) {
  const points = useMemo(() => {
    const recent = activities.slice(0, 12).reverse();
    if (recent.length === 0) return [];
    const max = Math.max(...recent.map((a) => a.calloriesBurned), 1);
    const width = 800;
    const step = width / Math.max(recent.length - 1, 1);
    return recent.map((a, i) => {
      const intensity = a.calloriesBurned / max;
      const spike = 10 + intensity * 34;
      return { x: i * step, y: 40 - spike / 2, spike };
    });
  }, [activities]);

  if (points.length < 2) {
    return (
      <div className={className}>
        <svg viewBox="0 0 800 80" className="w-full h-16" preserveAspectRatio="none">
          <line x1="0" y1="40" x2="800" y2="40" stroke="rgb(var(--border))" strokeWidth="2" strokeDasharray="4 6" />
        </svg>
      </div>
    );
  }

  const path = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} 40`;
      const prev = points[i - 1];
      const mid = (prev.x + p.x) / 2;
      return `L ${mid} 40 L ${mid} ${p.y} L ${p.x} 40`;
    })
    .join(" ");

  return (
    <div className={className}>
      <svg viewBox="0 0 800 80" className="w-full h-16" preserveAspectRatio="none">
        <motion.path
          d={path}
          fill="none"
          stroke="rgb(var(--ember))"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="3"
            fill="rgb(var(--ember))"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.03 }}
          />
        ))}
      </svg>
    </div>
  );
}
