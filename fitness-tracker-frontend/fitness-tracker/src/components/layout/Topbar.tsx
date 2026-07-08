import { LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { logout } from "@/hooks/useAuth";

export function Topbar() {
  const firstName = useAuthStore((s) => s.firstName);

  return (
    <header className="flex items-center justify-between border-b border-ink-100 dark:border-ink-700 bg-white/80 dark:bg-ink-800/80 backdrop-blur-sm px-6 py-4 sticky top-0 z-20">
      <div>
        <p className="text-sm text-ink-400">Welcome back{firstName ? "," : ""}</p>
        <p className="font-display font-semibold text-lg">{firstName ?? "Athlete"}</p>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="icon" onClick={logout} aria-label="Sign out">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
