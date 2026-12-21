
# COURTSIDE — NBA Analytics Frontend

[![Frontend CI](https://github.com/Fuzhaoz/nba-stats-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Fuzhaoz/nba-stats-frontend/actions/workflows/ci.yml)
[![Frontend CD](https://github.com/Fuzhaoz/nba-stats-frontend/actions/workflows/cd.yml/badge.svg)](https://github.com/Fuzhaoz/nba-stats-frontend/actions/workflows/cd.yml)

**Live Demo:** https://d29v7mdojqhia2.cloudfront.net/

**Backend Repository:** [nba-stats-api](https://github.com/Fuzhaoz/nba-stats-api)

## Overview

COURTSIDE is a full-stack NBA analytics platform built
for basketball fans who enjoy exploring the game through data.

The frontend provides an interactive and responsive
interface for browsing live scores, team performance,
player statistics, injury reports and game predictions.

Built with React and TypeScript, the application consumes
REST APIs provided by a Spring Boot backend and is
deployed on AWS through an automated CI/CD pipeline.

## Screenshots

### Dashboard

![Dashboard](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/dashboard.png)

### Game and Player Analytics

| Game Analysis | Player Profile |
|---|---|
| ![Game Detail](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/game%20detail.png) | ![Player Profile](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/player.png) |

### Teams and Standings

| Teams | Conference Standings |
|---|---|
| ![Teams](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/teams.png) | ![Standings](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/standings.png) |

### Players and Predictions

| Player Directory | Prediction Challenge |
|---|---|
| ![Players](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/players.png) | ![Predictions](https://raw.githubusercontent.com/Fuzhaoz/nba-stats-api/master/docs/screenshots/prediction.png) |

## Key Features

### Game Tracking

- Daily NBA schedules and live scores
- Detailed game results and box scores
- Quarter-by-quarter scoring
- Team matchup comparisons
- Game odds and injury reports
- Adaptive polling based on game status

### Team and Player Analytics

- Eastern and Western Conference standings
- Team profiles, rosters and season statistics
- Player search, pagination and team filtering
- Individual player statistics and game logs
- Statistical leaderboards

### User Experience

- User registration and login
- JWT-based authentication
- Personal profiles
- Favourite teams and players
- Game prediction challenges
- Prediction editing and leaderboards
- Responsive desktop and mobile layouts

## Technology Stack

| Category | Technologies |
|---|---|
| UI Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State Management | React Hooks and Context API |
| API Integration | Fetch API, REST, JSON |
| Authentication | JWT |
| Code Quality | ESLint, TypeScript |
| Package Management | npm |
| Hosting | Amazon S3, CloudFront |
| Cloud Authentication | AWS IAM, OIDC |
| CI/CD | GitHub Actions |

## Application Architecture

```mermaid
flowchart TD
    U[User]
    P[React Pages]
    C[Reusable Components]
    H[Hooks and Context Providers]
    A[API Client]
    B[Spring Boot REST API]
    D[(PostgreSQL)]

    U --> P
    P --> C
    P --> H
    P --> A
    H --> A
    A -->|HTTPS / JSON / JWT| B
    B --> D
```

The frontend separates page-level functionality,
reusable UI components, application state,
API communication and TypeScript data models.

## Engineering Decisions

### Component-Based Architecture

Reusable components are used for game cards, player
statistics, team comparisons, injury reports and
other shared interface elements.

This reduces duplicated UI logic and keeps page
components focused on their specific responsibilities.

### Type-Safe API Integration

TypeScript interfaces define the expected structures
of backend API responses.

API communication is separated from presentation logic,
making components easier to maintain and reducing
inconsistencies between pages.

### Centralised API Configuration

The backend base URL is configured through
`VITE_API_BASE_URL`.

A shared API client handles authenticated requests
and centralises common request behaviour.

Development and production environments can use
different backend URLs without modifying application code.

### Authentication and Shared State

React Context and hooks manage authentication
and shared user-specific state.

JWT tokens are attached to authenticated API requests,
while public basketball data remains accessible
without requiring an account.

### Adaptive Data Refresh

Game details are refreshed according to game status.

Live games use more frequent polling, while completed
games stop polling once box score data is synchronised.

Polling intervals are cleaned up when components
unmount or their dependencies change.

This avoids unnecessary API requests and reduces
background network activity.

### Responsive Design

The interface adapts to desktop and mobile screen sizes.

Responsive layouts are applied to navigation,
game cards, statistics tables, matchup comparisons
and prediction leaderboards.

## Production Architecture

```mermaid
flowchart TD
    U[User Browser]
    CF[Amazon CloudFront]
    S3[Private Amazon S3 Bucket]
    NG[Nginx Reverse Proxy]
    APP[Spring Boot on EC2]
    DB[(Amazon RDS PostgreSQL)]

    U -->|HTTPS| CF
    CF -->|Origin Access Control| S3
    U -->|HTTPS REST API| NG
    NG --> APP
    APP --> DB
```

The production frontend is built into static files
and stored in a private Amazon S3 bucket.

CloudFront delivers the application over HTTPS using
Origin Access Control to access the S3 origin.

Client-side routing is supported through CloudFront
error response configuration, allowing users to
refresh application routes directly.

## CI/CD Pipeline

```mermaid
flowchart TD
    A[Push / Pull Request]
    B[Frontend CI]
    C[Install Dependencies]
    D[Dependency Audit]
    E[ESLint]
    F[TypeScript and Vite Build]
    G[Upload Build Artifact]
    H[Successful Main Branch CI]
    I[AWS OIDC Authentication]
    J[Deploy to S3]
    K[CloudFront Invalidation]
    L[Verify Deployment]

    A --> B --> C --> D --> E --> F --> G
    G --> H --> I --> J --> K --> L
```

### Continuous Integration

The CI workflow performs:

- Reproducible dependency installation using `npm ci`
- Dependency vulnerability auditing
- ESLint validation
- TypeScript compilation
- Vite production build
- Build artifact publication

### Continuous Deployment

After a successful CI run on the main branch,
the CD workflow:

1. Verifies that the commit is current.
2. Downloads the build artifact from the CI run.
3. Authenticates with AWS using OIDC.
4. Uploads static assets to S3.
5. Uploads the entry HTML file.
6. Invalidates the CloudFront cache.
7. Waits for invalidation to complete.
8. Verifies the deployed HTML against the CI artifact.

AWS authentication uses temporary credentials rather
than long-lived AWS access keys stored in GitHub.

Static assets are uploaded before `index.html` to
reduce the risk of the application referencing
files that have not yet been deployed.

## Local Development

### Prerequisites

- Node.js 22
- npm
- Git
- A running COURTSIDE backend

### Clone the Repository

```bash
git clone https://github.com/Fuzhaoz/nba-stats-frontend.git
cd nba-stats-frontend
```

### Install Dependencies

```bash
npm ci
```

### Configure Environment Variables

Create a `.env.local` file in the project root.

For a locally running Spring Boot backend:

```env
VITE_API_BASE_URL=http://localhost:8080
```

For the Docker Compose backend:

```env
VITE_API_BASE_URL=http://localhost:9090
```

See `.env.example` for reference.

Vite environment variables are included in the client
build and must not contain private credentials or secrets.

### Start the Development Server

```bash
npm run dev
```

Default development URL:

`http://localhost:5173`

Ensure the backend CORS configuration allows
the frontend development origin.

## Build and Code Quality

Run ESLint:

```bash
npm run lint
```

Audit dependencies:

```bash
npm audit --audit-level=high
```

Create a production build:

```bash
npm run build
```

The generated static files are written to `dist/`.

Preview the production build locally:

```bash
npm run preview
```

Default preview URL:

`http://localhost:4173`

## Project Structure

```text
nba-stats-frontend/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── config/
│   ├── pages/
│   ├── types/
│   └── utils/
├── .env.example
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

## Project Status

The production MVP is deployed and operational.

- Responsive NBA analytics interface
- REST API integration
- Authentication and personalised features
- Automated code quality checks
- Automated AWS deployment
- Production deployment verification

Future improvements include automated frontend
component testing, end-to-end testing, accessibility
auditing and further performance optimisation.

For backend architecture, database design,
data synchronisation and deployment details,
see the [Backend Repository](https://github.com/Fuzhaoz/nba-stats-api).

## Data Source

Basketball data is provided by the
[BALLDONTLIE API](https://www.balldontlie.io/).

COURTSIDE is an independent personal project and is not
affiliated with or endorsed by the NBA.

## Author

**Tony Fu**

Backend Developer | Java | Spring Boot | AWS

[GitHub](https://github.com/Fuzhaoz)
