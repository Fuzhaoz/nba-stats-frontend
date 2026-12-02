import type {
    Player,
    PlayerPage,
    PlayerSeasonStats,
    PlayerGameLog
} from "../types/player";

import { apiRequest } from "./apiClient";

export type { Player } from "../types/player";

const BASE_URL = "/api/players";

// Get player profile by ID.
export async function getPlayerById(
    playerId: number
): Promise<Player> {

    return apiRequest<Player>(
        `${BASE_URL}/${playerId}`
    );
}

// Get players belonging to a specific team.
export async function getTeamRoster(
    teamId: number
): Promise<Player[]> {

    return apiRequest<Player[]>(
        `/api/teams/${teamId}/roster`
    );
}

// Get active players with pagination and optional filters.
export async function getActivePlayers(
    page: number = 0,
    size: number = 24,
    teamId?: number,
    position?: string
): Promise<PlayerPage> {

    const params = new URLSearchParams({
        page: String(page),
        size: String(size)
    });

    if (teamId !== undefined) {
        params.set("teamId", String(teamId));
    }

    if (position) {
        params.set("position", position);
    }

    return apiRequest<PlayerPage>(
        `${BASE_URL}/active?${params.toString()}`
    );
}

// Search active players by name.
export async function searchPlayers(
    name: string
): Promise<Player[]> {

    const params = new URLSearchParams({ name });

    return apiRequest<Player[]>(
        `${BASE_URL}/search?${params.toString()}`
    );
}

// Get player season averages.
export async function getPlayerSeasonStats(
    playerId: number,
    season: number
): Promise<PlayerSeasonStats | null> {

    return apiRequest<PlayerSeasonStats | null>(
        `${BASE_URL}/${playerId}/season-stats?season=${season}`
    );
}

// Get player game logs for the selected season.
export async function getPlayerGameLogs(
    playerId: number,
    season: number
): Promise<PlayerGameLog[]> {

    return apiRequest<PlayerGameLog[]>(
        `${BASE_URL}/${playerId}/game-logs?season=${season}`
    );
}