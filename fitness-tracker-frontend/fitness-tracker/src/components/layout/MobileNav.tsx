import { NavLink } from "react-router-dom";
import { LayoutDashboard, ListChecks, PlusCircle, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/activities", label: "History", icon: ListChecks },
  { to: "/activities/new", label: "Log", icon: PlusCircle },
  { to: "/recommendations", label: "Coach", icon: Sparkles },
  { to: "/profile", label: "Profile", icon: User },
];

export function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-ink-100 dark:border-ink-700 bg-white/95 dark:bg-ink-800/95 backdrop-blur-sm">
      <div className="flex justify-around py-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/activities"}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 px-3 py-1 text-[11px] font-medium",
                isActive ? "text-ember-600" : "text-ink-400"
              )
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
