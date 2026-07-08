import { Toaster } from "sonner";
import { useAuthInit } from "@/hooks/useAuth";
import { AppRouter } from "@/routes/router";

export function App() {
  useAuthInit();

  return (
    <>
      <AppRouter />
      <Toaster richColors position="top-right" />
    </>
  );
}
