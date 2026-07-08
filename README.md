# 🏋️ Fitness Tracker — Microservices Backend

> **Status: 🚧 In Progress** — Core event-driven pipeline is fully functional. API Gateway + Keycloak authentication is actively being integrated.

A distributed backend system built with Java and Spring Boot, following a microservices architecture. Each service is independently deployable, communicates via REST and Apache Kafka, and is registered with a central Eureka discovery server. All incoming requests are routed through an API Gateway which handles JWT validation via Keycloak.

---

## Architecture Overview

```
  Client Request
       │
       ▼
┌──────────────────┐        ┌─────────────────┐
│   API Gateway    │◄──────►│    Keycloak     │
│ (🚧 In Progress) │  JWT  │  (Auth Server)   │
│      :8080       │ Verify │ (🚧 In Progress)│
└────────┬─────────┘        └─────────────────┘
         │ (routes authenticated requests)
         │
         ▼
┌────────────────────────────────────────────────┐
│              Eureka Server :8761               │
│            (Service Registry ✅)               │
└──────┬──────────────────┬──────────────────────┘
       │                  │                  │
┌──────▼──────┐  ┌────────▼──────┐  ┌───────▼──────┐
│ userservice │  │activityservice│  │  aiservice   │
│   :8081 ✅  │◄─│   :8082 ✅   │  │  :8083 ✅    │
│ PostgreSQL  │  │   MongoDB     │  │   MongoDB    │
└─────────────┘  └───────┬───────┘  └──────▲───────┘
                         │  Kafka            │
                         └──►activity-events─┘
                              (async trigger)
```

---

## Services

### ✔️ eureka — Service Registry (Port 8761)
Netflix Eureka server. All microservices register here on startup and discover each other by name.

---

### ✔️ userservice (Port 8081)
Handles user registration and profile management. Persists structured user data in **PostgreSQL** via Spring Data JPA.

| Endpoint | Method | Description |
|---|---|---|
| `/api/users/register` | POST | Register a new user |
| `/api/users/{userId}` | GET | Fetch user profile |
| `/api/users/{userId}/validate` | GET | Internal — validate user existence |

**Tech:** Spring Boot · Spring Data JPA · PostgreSQL · Bean Validation · Eureka Client

---

### ✔️ activityservice (Port 8082)
Logs workout activities. Validates the user against userservice via WebClient, persists the activity in **MongoDB**, then publishes an event to a Kafka topic to asynchronously trigger AI recommendation generation.

| Endpoint | Method | Description |
|---|---|---|
| `/api/activities` | POST | Log a new fitness activity |

**Tech:** Spring Boot · MongoDB · Apache Kafka (Producer) · WebClient · Eureka Client

---

### ✔️ aiservice (Port 8083)
Consumes activity events from Kafka, builds a structured prompt, calls the **Gemini API**, parses the JSON response, and persists AI-generated recommendations (analysis, improvements, next workout suggestions, safety tips) in MongoDB.

| Endpoint | Method | Description |
|---|---|---|
| `/api/recommendations/{userId}` | GET | Fetch AI recommendations for a user |

**Tech:** Spring Boot · Apache Kafka (Consumer) · Google Gemini API · WebClient · MongoDB · Eureka Client

---

### 🚧 API Gateway (Port 8080) — In Progress
Single entry point for all client requests. Routes traffic to the appropriate microservice via Eureka. Intercepts every request and validates the JWT token issued by Keycloak before forwarding — downstream services do not handle auth themselves.

**Planned flow:**
```
Client → API Gateway → [validate JWT with Keycloak] → route to service
                           ↓ invalid token
                        401 Unauthorized
```

**Tech:** Spring Cloud Gateway · Spring Security · Keycloak (OAuth2 Resource Server)

---

### 🚧 Keycloak — Auth Server — In Progress
Centralized identity and access management. Issues JWT tokens on login. The API Gateway acts as the OAuth2 resource server and validates tokens against Keycloak.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Java 17+ |
| Framework | Spring Boot, Spring Cloud |
| Service Discovery | Netflix Eureka |
| API Gateway | Spring Cloud Gateway *(in progress)* |
| Auth | Keycloak + OAuth2 JWT *(in progress)* |
| Messaging | Apache Kafka |
| AI Integration | Google Gemini API |
| Databases | PostgreSQL (users), MongoDB (activities, recommendations) |
| HTTP Client | Spring WebClient (reactive) |
| Build Tool | Maven |

---

## Progress Tracker

### ✔️ Done
- [x] Eureka service registry — all services auto-register and discover each other
- [x] User registration and profile APIs with input validation
- [x] Activity logging with cross-service user validation via WebClient
- [x] Kafka producer in activityservice publishing `activity-events`
- [x] Kafka consumer in aiservice processing events asynchronously
- [x] Gemini API integration with structured prompt engineering
- [x] AI response parsing — analysis, improvements, suggestions, safety guidelines
- [x] Polyglot persistence — PostgreSQL for user data, MongoDB for activity and recommendation documents
- [x] Recommendation persistence and retrieval API

### 🚧 In Progress
- [ ] API Gateway with Spring Cloud Gateway
- [ ] Keycloak integration — JWT issuance and validation at the gateway
- [ ] Secure all downstream service routes behind the gateway

### 📋 Planned
- [ ] Docker Compose for local multi-service orchestration
- [ ] AWS deployment (ECS / EC2)
- [ ] Progress analytics and goal tracking endpoints
- [ ] More features coming...

---

## Running Locally

**Prerequisites:** Java 17+, Maven, PostgreSQL, MongoDB, Apache Kafka, Keycloak, Gemini API Key

```bash
# 1. Start Keycloak (Docker)
docker run -p 9090:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=admin \
  quay.io/keycloak/keycloak:latest start-dev

# 2. Start Eureka
cd eureka/eureka && mvn spring-boot:run

# 3. Start userservice
cd userservice/userservice && mvn spring-boot:run

# 4. Start activityservice
cd activityservice/activityservice && mvn spring-boot:run

# 5. Start aiservice
export GEMINI_URL=<your-gemini-url>
export GEMINI_KEY=<your-gemini-api-key>
cd aiservice/aiservice && mvn spring-boot:run

# 6. Start API Gateway (once implemented)
cd gateway/gateway && mvn spring-boot:run
```

> ⚠️ Start in the order listed. All services depend on Eureka. aiservice and activityservice depend on Kafka.

---

## Environment Variables

| Variable | Used In | Description |
|---|---|---|
| `GEMINI_URL` | aiservice | Gemini API endpoint URL |
| `GEMINI_KEY` | aiservice | Gemini API key |
| `KEYCLOAK_URL` | gateway *(planned)* | Keycloak server URL |
| `KEYCLOAK_REALM` | gateway *(planned)* | Keycloak realm name |
| `KEYCLOAK_CLIENT_ID` | gateway *(planned)* | Registered client ID |

---

## Flow: Logging an Activity (End-to-End)

```
1. Client sends POST /api/activities with JWT in Authorization header
2. API Gateway validates JWT with Keycloak                    [🚧 in progress]
3. Gateway routes request to activityservice
4. activityservice calls userservice to validate userId       [✅]
5. Activity saved to MongoDB                                  [✅]
6. Activity event published to Kafka topic activity-events    [✅]
7. aiservice consumes event, calls Gemini API                 [✅]
8. AI recommendation parsed and saved to MongoDB              [✅]
9. Client fetches recommendation via GET /api/recommendations/{userId} [✅]
```

---

*This project is under active development. The core event-driven pipeline is working end-to-end. Keycloak + API Gateway integration is currently in progress.*
