// Supported player statistics categories
export type StatType =
    | "pts"
    | "reb"
    | "ast"
    | "stl"
    | "blk";

// Player leaderboard data
export interface PlayerLeader {
    playerId: number;
    fullName: string;
    rank: number;
    value: number;
    gamesPlayed: number;
    imageUrl: string | null;
    teamAbbreviation: string | null;
}