import { apiRequest } from "./apiClient";
import type { PredictionStatsResponse, LeaderboardResponse} from "../types/prediction";

import type {
    PredictionRequest,
    PredictionResponse
} from "../types/prediction";

const BASE_URL = "/api/predictions";

// Create or update a prediction
export async function submitPrediction(
    request: PredictionRequest
): Promise<string> {

    return apiRequest<string>(BASE_URL, {
        method: "POST",
        authenticated: true,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request)
    });
}

export async function cancelPrediction(
    gameId: number
): Promise<void> {
    await apiRequest<void>(
        `${BASE_URL}/me/game/${gameId}`,
        {
            method: "DELETE",
            authenticated: true
        }
    );
}

// Retrieve the authenticated user's prediction history
export async function getMyPredictions(): Promise<PredictionResponse[]> {

    return apiRequest<PredictionResponse[]>(
        `${BASE_URL}/me`,
        {
            authenticated: true
        }
    );
}

// Retrieve the user's prediction for a specific game
export async function getMyPredictionByGame(
    gameId: number
): Promise<PredictionResponse | null> {

    return apiRequest<PredictionResponse | null>(
        `${BASE_URL}/me/game/${gameId}`,
        {
            authenticated: true
        }
    );
}

// Fetch prediction statistics for the authenticated user
export async function getMyPredictionStats(): Promise<PredictionStatsResponse> {
    return apiRequest<PredictionStatsResponse>(
        "/api/predictions/me/stats",
        { authenticated: true }
    );
}

// Fetch the public prediction leaderboard
export async function getLeaderboard(): Promise<LeaderboardResponse[]> {
    return apiRequest<LeaderboardResponse[]>(
        "/api/predictions/leaderboard"
    );
}