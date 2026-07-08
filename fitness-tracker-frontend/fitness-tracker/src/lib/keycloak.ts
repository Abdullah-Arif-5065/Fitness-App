import Keycloak from "keycloak-js";
console.log("KEYCLOAK ENV CHECK:", import.meta.env.VITE_KEYCLOAK_URL, import.meta.env.VITE_KEYCLOAK_REALM, import.meta.env.VITE_KEYCLOAK_CLIENT_ID);

// These map to the gateway's expected realm (see gateway/application.yaml:
// jwk-set-uri -> http://localhost:8181/realms/fitness-app/...). Override via
// .env for other environments.
const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL || "http://localhost:8181",
  realm: import.meta.env.VITE_KEYCLOAK_REALM || "fitness-app",
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || "fitness-app-client",
});

export default keycloak;
