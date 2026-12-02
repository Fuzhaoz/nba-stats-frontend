import type { TeamRecord } from "./standingsApi";
import { apiRequest } from "./apiClient";

const BASE_URL = "/api/teams";
const TEAM_STATS_URL = "/api/team-stats";
const GAMES_URL = "/api/games";

// Get team record for the selected season.
export async function getTeamRecord(
    teamId: number,
    season: number
): Promise<TeamRecord> {

    return apiRequest<TeamRecord>(
        `${BASE_URL}/${teamId}/record?season=${season}`
    );
}

export interface TeamSeasonStats {
    teamId: number;
    season: number;

    ppg: number;
    rpg: number;
    apg: number;

    fgPct: number;
    fg3Pct: number;
    ftPct: number;

    spg: number;
    bpg: number;
    turnovers: number;
    plusMinus: number;

    ppgRank: number | null;
    rpgRank: number | null;
    apgRank: number | null;

    fgPctRank: number | null;
    fg3PctRank: number | null;
    ftPctRank: number | null;

    spgRank: number | null;
    bpgRank: number | null;
    turnoversRank: number | null;
    plusMinusRank: number | null;
}

// Get team season statistics and league rankings.
export async function getTeamStats(
    teamId: number,
    season: number
): Promise<TeamSeasonStats> {

    return apiRequest<TeamSeasonStats>(
        `${TEAM_STATS_URL}/${teamId}?season=${season}`
    );
}

export interface RecentGame {
    gameId: number;
    date: string;
    status: string;
    datetime: string;

    homeTeamId: number;
    homeTeamName: string;
    homeTeamAbbreviation: string;
    homeTeamScore: number | null;

    visitorTeamId: number;
    visitorTeamName: string;
    visitorTeamAbbreviation: string;
    visitorTeamScore: number | null;

    winner: string | null;
}

// Get recent games for a specific team.
export async function getRecentGames(
    teamId: number,
    limit: number = 5
): Promise<RecentGame[]> {

    return apiRequest<RecentGame[]>(
        `${GAMES_URL}/recent/${teamId}?limit=${limit}`
    );
}

export interface TeamRosterPlayer {
    firstName: string;
    lastName: string;
    position: string | null;
    jerseyNumber: string | null;

    height: string | null;
    weight: string | null;

    college: string | null;
    country: string | null;

    draftYear: number | null;
    draftRound: number | null;
    draftNumber: number | null;

    teamName: string;
    teamAbbreviation: string;
}

// Get the roster of a specific team.
export async function getTeamRoster(
    teamId: number
): Promise<TeamRosterPlayer[]> {

    return apiRequest<TeamRosterPlayer[]>(
        `${BASE_URL}/${teamId}/roster`
    );
}

export interface Team {
    teamId: number;
    name: string;
    fullName: string;
    abbreviation: string;
    city: string;
    conference: "East" | "West";
    division: string;
}

// Get all NBA teams.
export async function getAllTeams(): Promise<Team[]> {

    return apiRequest<Team[]>(BASE_URL);
}