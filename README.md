# Telematics Dashboard

A modern React + TypeScript fleet management frontend. The first version targets Wialon-based telematics, but all UI code is isolated from Wialon through a provider-neutral `TelematicsService` interface so the product can progressively migrate to proprietary Spring Boot middleware using a strangler-pattern approach.

## Proposed folder structure

```text
src/
  domain/                  # Strongly typed tenant, user, vehicle, position, event and alarm models
  services/telematics/     # Provider-neutral interface plus mock, Wialon and backend adapters
  components/              # Small reusable feature and shared UI components
  pages/                   # Route-level pages
  hooks/                   # TanStack Query hooks that call only TelematicsService
  store/                   # Lightweight Zustand global state
  layouts/                 # Responsive shell, sidebar and route guards
  mocks/                   # Realistic demo data for mock mode
  utils/                   # Formatting and environment helpers
```

## Architectural assumptions

- **UI never calls Wialon directly.** Pages and components consume hooks from `src/hooks/useTelematics.ts`, and those hooks delegate to the active `TelematicsService` implementation.
- **Provider selection is runtime configuration.** `VITE_TELEMATICS_PROVIDER=mock | wialon | backend` chooses the adapter in `src/services/telematics/index.ts`.
- **Mock mode is first-class.** Local demos, UI work and tests run without Wialon credentials or backend services.
- **Wialon integration is intentionally thin for now.** The adapter contains Remote API scaffolding and TODOs for account-specific item flags, command catalogues, notifications, report templates and track message mapping.
- **Backend migration is incremental.** The Spring Boot adapter already points to placeholder REST endpoints such as `/api/vehicles`, `/api/events` and `/api/alarms`. Features can move from Wialon to backend one method at a time without rewriting UI routes.
- **No committed secrets.** Wialon tokens and backend URLs belong in `.env` files, not source code.

## Features in this first version

- Login page with provider-aware Wialon token input.
- Responsive main layout with sidebar navigation.
- Dashboard metrics, vehicle list and Leaflet map.
- Vehicle list and vehicle detail page.
- Current vehicle status and basic command action.
- Events and alarms page.
- Basic track history visualization.
- Provider settings page documenting active adapter configuration.
- Realistic mock/demo data.
- Unit/component tests for the mock adapter, provider factory and vehicle list.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal. The default provider is `mock`, so no external services are required.

## Environment variables

```bash
# mock | wialon | backend
VITE_TELEMATICS_PROVIDER=mock

# Used by BackendTelematicsService. Leave blank to use same origin.
VITE_BACKEND_BASE_URL=http://localhost:8080

# Used by WialonTelematicsService. Do not commit real tokens.
VITE_WIALON_BASE_URL=https://hst-api.wialon.com
VITE_WIALON_TOKEN=
```

## Provider adapters

### MockTelematicsService

- Used for local development, demos and UI testing.
- Returns realistic vehicles, positions, alarms, events, reports and track history.
- Requires no external dependencies or tokens.

### WialonTelematicsService

- Uses Wialon Remote API style calls through `/wialon/ajax.html`.
- Supports token login scaffolding and basic unit search mapping.
- Contains TODOs where production Wialon account details are needed, including notifications, reports, commands and historical message flags.

### BackendTelematicsService

- Targets future proprietary Spring Boot REST endpoints.
- Placeholder endpoints include:
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `GET /api/vehicles`
  - `GET /api/vehicles/{vehicleId}`
  - `GET /api/positions/current`
  - `GET /api/vehicles/{vehicleId}/track`
  - `GET /api/events`
  - `GET /api/alarms`
  - `POST /api/vehicles/{vehicleId}/commands`
  - `GET /api/reports`

## Strangler-pattern migration plan

1. Start with `VITE_TELEMATICS_PROVIDER=wialon` for current production telemetry.
2. Build Spring Boot endpoints behind `BackendTelematicsService` using the same TypeScript domain contracts.
3. Migrate capabilities method-by-method, for example vehicles first, then positions, then events/alarms.
4. Keep UI contracts stable by only changing adapter implementation details.
5. Eventually switch `VITE_TELEMATICS_PROVIDER=backend` once middleware covers required features.

## Available scripts

```bash
npm run dev       # start Vite dev server
npm run build     # type-check and create production build
npm run test      # run Vitest tests
npm run lint      # run ESLint
```

## TODOs and next steps

- Confirm Wialon account-specific unit flags, custom fields and sensor mappings.
- Implement Wialon historical track retrieval with `messages/load_interval` and `messages/get_messages`.
- Map Wialon notifications to the normalized `Event` and `Alarm` models.
- Wire command catalogue and report templates once production Wialon configuration is known.
- Add authentication/session persistence once the backend security model is defined.
