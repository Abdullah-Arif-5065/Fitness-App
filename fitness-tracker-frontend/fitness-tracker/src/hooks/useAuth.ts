import { useEffect, useRef } from "react";
import keycloak from "@/lib/keycloak";
import { useAuthStore } from "@/store/authStore";

/**
 * Initializes the Keycloak adapter exactly once for the app's lifetime and
 * mirrors its session into the Zustand auth store, so any component can read
 * auth state without touching the Keycloak instance directly.
 */
export function useAuthInit() {
  const initRan = useRef(false);
  const setSession = useAuthStore((s) => s.setSession);

  useEffect(() => {
    if (initRan.current) return;
    initRan.current = true;

    keycloak
      .init({ onLoad: "check-sso", pkceMethod: "S256", silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html` })
      .then((authenticated) => {
        const parsed = keycloak.tokenParsed;
        setSession({
          initialized: true,
          authenticated,
          keyCloakId: parsed?.sub ?? null,
          email: (parsed?.email as string) ?? null,
          firstName: (parsed?.given_name as string) ?? null,
          lastName: (parsed?.family_name as string) ?? null,
        });
      })
      .catch(() => {
        setSession({ initialized: true, authenticated: false });
      });

    keycloak.onTokenExpired = () => {
      keycloak.updateToken(30).catch(() => keycloak.login());
    };
  }, [setSession]);
}

export function login() {
  keycloak.login();
}

export function logout() {
  keycloak.logout({ redirectUri: window.location.origin });
}

export function register() {
  keycloak.register();
}