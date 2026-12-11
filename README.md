# COURTSIDE — NBA Stats Frontend

COURTSIDE is a full-stack NBA statistics and analytics platform for basketball fans who want to follow games, explore player and team performance, and analyse matchups.

This repository contains the frontend application, built with React, TypeScript, Vite and Tailwind CSS. It consumes REST APIs provided by a Spring Boot backend backed by PostgreSQL.

Backend repository: https://github.com/Fuzhaoz/nba-stats-api

## Features

### Games
- Daily schedules, live scores and historical results
- Game details, box scores and quarter-by-quarter scoring
- Team matchup comparisons, game odds and injury reports
- Game prediction challenges

### Teams
- Conference standings and team season statistics
- Team profiles and rosters

### Players
- Player directory with pagination, name search and team filtering
- Player profiles, season statistics and individual game logs
- Statistical leaders and injury information

### User Features
- Registration and JWT-based authentication
- User profiles
- Favourite teams and players
- Predictions and prediction leaderboards

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| TypeScript | Static typing and API data models |
| Vite | Development server and production build |
| Tailwind CSS | Responsive styling |
| REST APIs | Backend communication |
| JWT | Authenticated API requests |
| npm | Dependency management |

## Application Architecture

```mermaid
flowchart TD
    A[React Pages] --> B[Reusable Components]
    A --> C[API Modules]
    C --> D[Central API Client]
    E[Environment Configuration] --> D
    D -->|HTTP / JSON| F[Spring Boot Backend]
    F -->|JDBC| G[(PostgreSQL)]
```

Pages coordinate data fetching and user interactions. Reusable components handle presentation, while API modules and TypeScript models separate backend communication from UI logic.

## Engineering Decisions

### Centralised API Configuration

The API base URL is configured through `VITE_API_BASE_URL` and managed in `src/config/apiConfig.ts`. This allows the same frontend source code to work with local, Docker-based and future production backend environments.

### API Client and Type Safety

A shared API client centralises request handling, authentication headers and response processing. TypeScript interfaces describe API payloads and frontend data models. Where necessary, API responses are mapped into the structures used by UI components.

### Component-Based Design

Reusable components separate presentation from page-level logic. Player cards, injury status badges, injury reports and matchup comparisons provide consistent presentation across relevant pages.

### Pagination and Filtering

The player directory uses backend pagination, name search and team filtering rather than loading the entire player dataset into the browser.

### Authentication

The frontend uses JWT-based authentication provided by the backend. Authenticated requests include a Bearer token. The backend remains responsible for validating credentials, tokens and access permissions.

### Injury Information

Injury reports display the latest available information from the external data provider. They do not represent confirmed game-specific starting lineups or participation decisions. Estimated return dates are displayed as date-only values without unnecessary time zone conversion.

## Getting Started

### Prerequisites

- Node.js 22.12+ (or a compatible newer version)
- npm
- Git
- A running COURTSIDE backend

### 1. Clone the Repository

```bash
git clone https://github.com/Fuzhaoz/nba-stats-frontend.git
cd nba-stats-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

macOS / Linux:

```bash
cp .env.example .env.local
```

Choose the API base URL for your backend environment:

| Environment | API Base URL |
|---|---|
| Local Spring Boot | `http://localhost:8080` |
| Docker Compose | `http://localhost:9090` |
| Production | Deployment-specific HTTPS URL (planned) |

For the Docker environment:

```properties
VITE_API_BASE_URL=http://localhost:9090
```

Restart the Vite development server after changing environment variables. Variables prefixed with `VITE_` are exposed to client-side code and must not contain passwords, private API keys or JWT signing secrets.

### 4. Start the Backend

Follow the instructions in the [backend repository](https://github.com/Fuzhaoz/nba-stats-api) to run Spring Boot locally or start its Docker Compose environment.

For Docker Compose, run the following from the backend repository after configuring its environment files and external Docker resources:

```bash
docker compose up -d --build
```

Verify the Docker backend at `http://localhost:9090/actuator/health`.

A newly initialised database requires NBA data synchronisation or restoration from a compatible backup before basketball data is available.

### 5. Start the Frontend

From the frontend repository:

```bash
npm run dev
```

The development server is available at `http://localhost:5173` by default.

The backend must allow the frontend origin through its CORS configuration.

## Local Docker Integration

The frontend runs on the host through Vite, while the backend and database run in Docker Compose.

```mermaid
flowchart TD
    A["Browser / React :5173"]
    subgraph Docker Compose
        B["Spring Boot :8080"]
        C[("PostgreSQL :5432")]
        D[(Persistent Volume)]
        B -->|JDBC| C
        C --- D
    end
    A -->|HTTP localhost:9090| B
```

| Component | Address or configuration |
|---|---|
| Frontend development server | `localhost:5173` |
| Vite build preview | `localhost:4173` |
| Local backend | `localhost:8080` |
| Docker backend | `localhost:9090` |
| Docker PostgreSQL | `courtside-db:5432` (internal) |

The browser communicates with the backend through HTTP and never connects directly to PostgreSQL. The database port is not published by the Docker Compose configuration.

## Production Build

Configure the intended API base URL before building the application.

```bash
npm run build
```

Vite generates static production assets in the `dist` directory. The API URL is embedded at build time, so changing the deployment API URL requires rebuilding the frontend.

Preview the production build locally:

```bash
npm run preview
```

The preview server uses port 4173 by default. Ensure that the backend CORS configuration allows the preview origin. Vite preview is intended for local verification, not production hosting.

## Code Quality and Verification

```bash
npm run lint
npm run build
```

Manual integration testing covers public basketball pages, player search, game details, injury reports, registration, login and favourite teams and players.

Use the browser developer tools Network panel to verify that requests target the configured backend and return the expected HTTP responses.

## Deployment Status

### Completed

- Environment-based API configuration
- Local development and production build verification
- Integration with Dockerised Spring Boot and PostgreSQL
- Public page and authentication integration testing

### Planned

- AWS frontend hosting
- HTTPS and production API configuration
- Single-page application routing configuration on the hosting platform
- Automated build and deployment with GitHub Actions

## Roadmap

- Production deployment and CI/CD
- Advanced player and team analytics
- Recent performance analysis
- MVP power rankings
- AI-assisted basketball analysis

## Data Source

Basketball data is provided by the BALLDONTLIE API through the backend.

https://www.balldontlie.io/

Data availability depends on the external provider and subscription plan. COURTSIDE is an independent personal project and is not affiliated with the NBA.

## Author

Tony Fu

GitHub: https://github.com/Fuzhaoz
