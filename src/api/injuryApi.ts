import type { PlayerInjury } from "../types/playerInjury";
import { apiRequest, ApiError } from "./apiClient";

const BASE_URL = "/api/injuries";

// Retrieve the latest injury information for a player
export async function getPlayerInjury(
    playerId: number
): Promise<PlayerInjury | null> {

    try {
        return await apiRequest<PlayerInjury>(
            `${BASE_URL}/player/${playerId}`
        );
    } catch (error) {

        if (error instanceof ApiError && error.status === 404) {
            return null;
        }

        throw error;
    }
}