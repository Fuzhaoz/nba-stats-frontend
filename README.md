# COURTSIDE — NBA Stats Frontend

COURTSIDE is an NBA statistics and analytics platform
for basketball fans who want to follow live games,
explore player and team performance, compare matchups,
and participate in game prediction challenges.

This repository contains the frontend application,
built with React, TypeScript, Vite and Tailwind CSS.
It communicates with a Spring Boot backend through
REST APIs.

Backend repository:
https://github.com/Fuzhaoz/nba-stats-api

## Features

### Dashboard

- Daily NBA schedules and live scores
- Game results and upcoming matchups
- Statistical leaders across major categories

### Games

- Game details and box scores
- Quarter-by-quarter scoring
- Team matchup comparisons
- Game odds
- Player injury reports
- Game prediction challenges

### Teams

- Conference standings
- Team profiles and season statistics
- Team rosters
- Team performance comparisons

### Players

- Paginated player directory
- Player name search and team filtering
- Player profiles and season statistics
- Individual game logs
- Player injury status and injury details

### User Features

- User registration and login
- User profiles
- Favourite teams and players
- Game predictions
- Prediction leaderboards

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface development |
| TypeScript | Static typing and API contracts |
| Vite | Development server and production build |
| Tailwind CSS 4 | Styling and layout |
| React Router | Client-side navigation |
| Fetch API | HTTP communication |
| JWT | Authenticated API requests |
| ESLint | Static code analysis |
| npm | Dependency management |

## Application Structure

```text
src/
├── api/          # Backend API integration
├── components/   # Reusable UI components
├── config/       # Application configuration
├── pages/        # Page-level components
├── types/        # TypeScript data models
├── utils/        # Shared utility functions
├── App.tsx       # Application entry and routing
└── main.tsx      # React application bootstrap
```

The application separates API communication, data models,
page-level logic and reusable UI components to reduce
coupling and improve maintainability.

## Engineering Decisions

### Centralised API Communication

Backend communication is managed through dedicated API
modules and a shared API client.

This provides a consistent approach to HTTP requests,
authentication headers, response handling and API
configuration.

Page components can focus on rendering data and handling
user interactions rather than implementing HTTP
communication directly.

### TypeScript Data Models

TypeScript interfaces define the expected structure of
application data and backend responses.

API response mapping is used where the backend response
structure differs from the frontend data model.

This helps maintain a clear contract between the frontend
and backend while reducing type-related errors during
development.

### Component-Based Design

Reusable components are used for player cards, game
information, matchup comparisons, statistical displays
and injury status indicators.

Page-level components manage data retrieval and user
interactions, while smaller components are responsible
for presenting specific information.

### Server-Side Pagination and Filtering

The player directory uses backend pagination, player
name search and team filtering.

Rather than loading the entire player dataset into the
browser, the frontend requests the relevant page from
the backend.

This limits unnecessary data transfer and reduces the
amount of data managed by the client.

### Loading and Error Handling

Data-driven pages manage loading, error and empty states
where appropriate.

These states provide feedback while data is being
retrieved and help distinguish unavailable data from
failed requests.

### Authentication

Authenticated requests include a JWT access token.

The shared API client handles authentication-related
responses and supports application-wide handling of
unauthorised requests.

Access control for protected resources is enforced by
the backend.

### Injury Information

Player injury information is displayed on relevant
player profiles and upcoming game detail pages.

Status indicators distinguish reported conditions such
as Out, Questionable, Probable and Day-to-Day.

These reports reflect the latest available injury data
and do not guarantee whether a player will participate
in a specific game.

### Environment Configuration

The backend API URL is configured through Vite
environment variables rather than being hardcoded
throughout the application.

This allows the same source code to be built for
different deployment environments.

Frontend environment variables are included in the
client-side build and must not contain credentials,
private API keys or other sensitive information.

## Getting Started

### Prerequisites

- Node.js compatible with Vite 7
- npm
- Git
- A running COURTSIDE backend application

### 1. Clone the Repository

```bash
git clone https://github.com/Fuzhaoz/nba-stats-frontend.git
cd nba-stats-frontend
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure the Backend URL

Create a `.env.local` file in the project root.

Refer to `.env.example` for the required configuration.

```properties
VITE_API_BASE_URL=http://localhost:8080
```

Ensure the backend application is running and its CORS
configuration allows requests from the frontend origin.

### 4. Start the Development Server

```bash
npm run dev
```

The development server normally runs at:

```text
http://localhost:5173
```

## Production Build

Configure `VITE_API_BASE_URL` with the appropriate
backend URL before building the application.

```bash
npm run build
```

The build process runs TypeScript compilation checks
and generates optimised static assets using Vite.

The generated files are stored in the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

This starts a local server for previewing the generated
production build.

It is intended for local verification rather than
production hosting.

## Code Quality

Run ESLint to check the source code:

```bash
npm run lint
```

Run the production build to verify TypeScript
compilation and application bundling:

```bash
npm run build
```

## Deployment Status

Production deployment is currently in progress.

The planned frontend deployment uses static website
assets hosted on AWS S3 and delivered through
Amazon CloudFront.

The frontend will communicate with the deployed
backend through HTTPS.

Deployment documentation and a live application URL
will be added after the production environment has
been configured and verified.

## Roadmap

- Production deployment
- Advanced player and team analytics
- Recent performance analysis
- MVP power rankings
- Frontend performance improvements
- AI-assisted basketball analysis

## Data Source

Basketball data is retrieved through the COURTSIDE
backend, which integrates with the BALLDONTLIE API.

https://www.balldontlie.io/

COURTSIDE is an independent personal project and is
not affiliated with the NBA.

## Author

Tony Fu

GitHub: https://github.com/Fuzhaoz