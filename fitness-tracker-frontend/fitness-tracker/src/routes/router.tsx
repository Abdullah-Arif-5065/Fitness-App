import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { LandingPage } from "@/pages/LandingPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { Loader2 } from "lucide-react";

// Route-level code splitting keeps the initial bundle lean.
const DashboardPage = lazy(() => import("@/pages/DashboardPage").then((m) => ({ default: m.DashboardPage })));
const ActivitiesPage = lazy(() => import("@/pages/ActivitiesPage").then((m) => ({ default: m.ActivitiesPage })));
const LogActivityPage = lazy(() => import("@/pages/LogActivityPage").then((m) => ({ default: m.LogActivityPage })));
const ActivityDetailPage = lazy(() =>
  import("@/pages/ActivityDetailPage").then((m) => ({ default: m.ActivityDetailPage }))
);
const RecommendationsPage = lazy(() =>
  import("@/pages/RecommendationsPage").then((m) => ({ default: m.RecommendationsPage }))
);
const ProfilePage = lazy(() => import("@/pages/ProfilePage").then((m) => ({ default: m.ProfilePage })));

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <Loader2 className="h-5 w-5 animate-spin text-ember" />
    </div>
  );
}

function withSuspense(node: React.ReactNode) {
  return <Suspense fallback={<PageFallback />}>{node}</Suspense>;
}

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: "/dashboard", element: withSuspense(<DashboardPage />) },
          { path: "/activities", element: withSuspense(<ActivitiesPage />) },
          { path: "/activities/new", element: withSuspense(<LogActivityPage />) },
          { path: "/activities/:id", element: withSuspense(<ActivityDetailPage />) },
          { path: "/recommendations", element: withSuspense(<RecommendationsPage />) },
          { path: "/profile", element: withSuspense(<ProfilePage />) },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
