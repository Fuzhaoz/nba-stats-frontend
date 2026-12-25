export type PredictionSide = "HOME" | "AWAY";

export type PredictionStatus =
    | "PENDING"
    | "WIN"
    | "LOSS"
    | "PUSH";

// Request payload for creating or updating a prediction
export interface PredictionRequest {
    gameId: number;
    side: PredictionSide;
}

// Prediction details returned by the backend
export interface PredictionResponse {
    id: number;
    gameId: number;
    side: PredictionSide;
    spreadHomeSnapshot: number;
    status: PredictionStatus;

    createdAt: string;
    updatedAt: string;

    date: string;
    datetime: string | null;
    gameStatus: string;

    homeTeamName: string | null;
    homeTeamAbbreviation: string | null;
    homeTeamScore: number | null;

    awayTeamName: string | null;
    awayTeamAbbreviation: string | null;
    awayTeamScore: number | null;
}

// Personal prediction statistics returned by the backend
export interface PredictionStatsResponse {
    totalPredictions: number;
    wins: number;
    losses: number;
    pushes: number;
    pending: number;
    winRate: number;
}

// Leaderboard entry returned by the backend
export interface LeaderboardResponse {
    rank: number;
    userId: number;
    username: string;
    wins: number;
    losses: number;
    totalPredictions: number;
    winRate: number;
    rating: number;
}