import { apiRequest } from "./apiClient";

const BASE_URL = "/api/teams";

export interface TeamRecord {
    teamId: number;
    teamName: string;
    abbreviation: string;
    conference: string;
    conferenceRank: number;
    wins: number;
    losses: number;
    winPercentage: number;
    streak: string;
}

type StandingsResponse = Record<string, TeamRecord[]>;

// Get league standings for the selected season.
export async function getStandings(
    season: number
): Promise<TeamRecord[]> {

    const data = await apiRequest<StandingsResponse>(
        `${BASE_URL}/standings?season=${season}`
    );

    return Object.values(data).flat();
}
