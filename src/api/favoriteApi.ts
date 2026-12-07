import { apiRequest } from "./apiClient";
import type { Team } from "./teamApi";
import type { Player } from "../types/player";

const BASE_URL = "/api/favorites";

// Retrieve the user's favorite teams
export async function getFavoriteTeams(): Promise<Team[]> {

    return apiRequest<Team[]>(
        `${BASE_URL}/teams`,
        {
            authenticated: true
        }
    );
}

// Add a team to favorites
export async function addFavoriteTeam(
    teamId: number
): Promise<void> {

    await apiRequest<void>(
        `${BASE_URL}/teams/${teamId}`,
        {
            method: "PUT",
            authenticated: true
        }
    );
}

// Remove a team from favorites
export async function removeFavoriteTeam(
    teamId: number
): Promise<void> {

    await apiRequest<void>(
        `${BASE_URL}/teams/${teamId}`,
        {
            method: "DELETE",
            authenticated: true
        }
    );
}

// Retrieve the user's favorite players
export async function getFavoritePlayers(): Promise<Player[]> {

    return apiRequest<Player[]>(
        `${BASE_URL}/players`,
        {
            authenticated: true
        }
    );
}

// Add a player to favorites
export async function addFavoritePlayer(
    playerId: number
): Promise<void> {

    await apiRequest<void>(
        `${BASE_URL}/players/${playerId}`,
        {
            method: "PUT",
            authenticated: true
        }
    );
}

// Remove a player from favorites
export async function removeFavoritePlayer(
    playerId: number
): Promise<void> {

    await apiRequest<void>(
        `${BASE_URL}/players/${playerId}`,
        {
            method: "DELETE",
            authenticated: true
        }
    );
}