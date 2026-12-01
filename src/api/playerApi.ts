import type {
    Player,
    PlayerPage,
    PlayerSeasonStats,
    PlayerGameLog
} from "../types/player";

import { API_BASE_URL } from "../config/apiConfig";

export type { Player } from "../types/player";

const BASE_URL = `${API_BASE_URL}/api/players`;

// Get player profile by ID.
export async function getPlayerById(
    playerId: number
): Promise<Player> {

    const response = await fetch(
        `${BASE_URL}/${playerId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch player profile");
    }

    return response.json();
}


export async function getTeamRoster(teamId: number): Promise<Player[]> {
    const response = await fetch(
        `${API_BASE_URL}/api/teams/${teamId}/roster`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch team roster");
    }

    return response.json();
}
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

    const response = await fetch(
        `${BASE_URL}/active?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch active players");
    }

    return response.json();
}

export async function searchPlayers(
    name: string
): Promise<Player[]> {

    const params = new URLSearchParams({ name });

    const response = await fetch(
        `${BASE_URL}/search?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to search players");
    }

    return response.json();
}

// Get player season averages.
export async function getPlayerSeasonStats(
    playerId: number,
    season: number
): Promise<PlayerSeasonStats | null> {

    const response = await fetch(
        `${BASE_URL}/${playerId}/season-stats?season=${season}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch player season stats");
    }

    const body = await response.text();

    return body.trim() ? JSON.parse(body) : null;
}


// Get player game logs for the selected season.
export async function getPlayerGameLogs(
    playerId: number,
    season: number
): Promise<PlayerGameLog[]> {

    const response = await fetch(
        `${BASE_URL}/${playerId}/game-logs?season=${season}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch player game logs");
    }

    return response.json();
}