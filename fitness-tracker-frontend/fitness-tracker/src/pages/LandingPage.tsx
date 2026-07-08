import { motion } from "framer-motion";
import { Activity, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
// import { login } from "@/hooks/useAuth";
import { login, register } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

export function LandingPage() {
  const { initialized, authenticated } = useAuthStore();

  // Don't render the marketing page for someone who's already logged in —
  // send them straight to the dashboard instead.
  if (initialized && authenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-900 flex flex-col">
      <header className="flex items-center justify-between px-6 md:px-10 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ember">
            <Activity className="h-4 w-4 text-white" />
          </div>
          <span className="font-display text-lg font-semibold">Pulse</span>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-5xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
              Every workout, <span className="text-ember">read back to you</span> in plain language.
            </h1>
            <p className="mt-5 text-ink-400 text-lg max-w-md">
              Log a session and get a coach's breakdown of pace, effort, and what to do next —
              generated the moment you finish.
            </p>
            {/* <Button size="lg" className="mt-8" onClick={login}>
              Sign in to get started <ArrowRight className="h-4 w-4" />
            </Button> */}
            <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" onClick={login}>
                  Sign in <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={register}>
                  Create an account
                </Button>
              </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid gap-4"
          >
            <div className="rounded-card border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-800 p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-ember-50 dark:bg-ember-900/30">
                <TrendingUp className="h-5 w-5 text-ember-600" />
              </div>
              <div>
                <p className="font-medium">Trends that actually mean something</p>
                <p className="text-sm text-ink-400">Calories, duration, and pace charted over time.</p>
              </div>
            </div>
            <div className="rounded-card border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-800 p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-tide-50 dark:bg-tide-900/30">
                <Sparkles className="h-5 w-5 text-tide-600" />
              </div>
              <div>
                <p className="font-medium">AI feedback per session</p>
                <p className="text-sm text-ink-400">Improvements, suggestions, and safety notes — not generic tips.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
