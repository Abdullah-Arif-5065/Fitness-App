# Pulse — Fitness Tracker Frontend

A React 19 + TypeScript frontend for the Fitness-App Spring Boot microservices
(Eureka, Gateway, userservice, activityservice, aiservice).

## Stack

React 19 · Vite · TypeScript · Tailwind CSS · React Router · TanStack Query ·
Axios · React Hook Form + Zod · Framer Motion · Recharts · Zustand · Sonner ·
Keycloak (keycloak-js)

## Prerequisites

- Node.js 18+
- The backend running: Eureka (8761) → Gateway (8080) → userservice (8081) →
  activityservice (8082) → aiservice (8083), plus Postgres, MongoDB, Kafka,
  and a Keycloak instance with a `fitness-app` realm.

## 1. Configure Keycloak

The gateway expects a realm called `fitness-app` (see
`gateway/src/main/resources/application.yaml` → `jwk-set-uri`). In that realm,
create a **public** client for this frontend:

- Client ID: `fitness-app-client` (or update `.env` to match)
- Client authentication: **off** (public client, uses PKCE)
- Standard flow: **enabled**
- Valid redirect URIs: `http://localhost:5173/*`
- Web origins: `http://localhost:5173`

## 2. Configure the frontend

```bash
cp .env.example .env
# edit .env if your Keycloak URL/realm/client differ
```

## 3. Install and run

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. API calls to `/api/**` are proxied to
the gateway at `http://localhost:8080` in dev (see `vite.config.ts`); in
production, point a reverse proxy or the `VITE_API_BASE` equivalent at your
deployed gateway.

## Notes on the backend

Two backend changes were needed to support this frontend (already applied to
the provided Spring Boot project):

1. **`activityservice`** had no read endpoints — only `POST /api/activities`
   existed. Added `GET /api/activities/user/{userId}` (history, newest first)
   and `GET /api/activities/{activityId}`.
2. **`userservice`**'s `GET /api/users/{userId}` looks up by the Postgres
   UUID, but the frontend/gateway only ever has the Keycloak subject ID. Added
   `GET /api/users/keycloak/{keyCloakId}` for profile lookups.
3. **CORS** wasn't configured anywhere. Added a `CorsWebFilter` bean to the
   gateway allowing `localhost:5173` (adjust for your deployed origin).

## Project structure

```
src/
  api/          axios client + one service module per backend service
  components/   reusable UI: primitives (ui/), layout shell, states, cards
  hooks/        React Query hooks + auth hook
  pages/        one file per route
  routes/       router config with lazy-loaded routes
  store/        zustand stores (auth session, theme)
  types/        TS interfaces mirroring backend DTOs exactly
  lib/          keycloak client, cn() helper, formatting helpers
```

## Known limitations (carried from backend scope)

- No update/delete on activities — the backend doesn't expose those yet.
- AI recommendations are generated asynchronously off a Kafka event; the
  activity detail page polls briefly and shows a "still processing" state if
  the recommendation isn't ready yet, rather than blocking on it.
- No admin views — `UserRole.ADMIN` exists in the backend but nothing in the
  API differentiates admin behavior yet.
