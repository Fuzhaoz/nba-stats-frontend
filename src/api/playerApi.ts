import type { Player, PlayerPage } from "../types/player";

export type { Player } from "../types/player";

const BASE_URL = "http://localhost:8080/api/players";

export async function getTeamRoster(teamId: number): Promise<Player[]> {
    const response = await fetch(
        `http://localhost:8080/api/teams/${teamId}/roster`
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