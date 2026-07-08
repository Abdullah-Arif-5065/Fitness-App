import { NavLink } from "react-router-dom";
import { LayoutDashboard, ListChecks, PlusCircle, Sparkles, User, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/activities", label: "History", icon: ListChecks },
  { to: "/activities/new", label: "Log Activity", icon: PlusCircle },
  { to: "/recommendations", label: "AI Coach", icon: Sparkles },
  { to: "/profile", label: "Profile", icon: User },
];

export function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-60 shrink-0 flex-col border-r border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-800 px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ember">
          <Activity className="h-4 w-4 text-white" />
        </div>
        <span className="font-display text-lg font-semibold">Pulse</span>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/activities"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-ember-50 text-ember-700 dark:bg-ember-900/30 dark:text-ember-200"
                  : "text-ink-500 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-ink-700"
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
