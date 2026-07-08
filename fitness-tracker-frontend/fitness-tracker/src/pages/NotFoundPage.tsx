import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-50 dark:bg-ink-900 px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-100 dark:bg-ink-700">
        <Compass className="h-6 w-6 text-ink-400" />
      </div>
      <h1 className="font-display text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-ink-400 max-w-sm">The page you're looking for doesn't exist or moved.</p>
      <Link to="/dashboard">
        <Button>Back to dashboard</Button>
      </Link>
    </div>
  );
}
