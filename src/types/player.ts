export interface Player {
    playerId: number;
    firstName: string;
    lastName: string;
    position: string | null;
    height: string | null;
    weight: string | null;
    jerseyNumber: string | null;
    college: string | null;
    country: string | null;
    teamId: number | null;
    teamName: string | null;
    teamAbbreviation: string | null;
    draftYear: number | null;
    draftRound: number | null;
    draftNumber: number | null;
    imageUrl: string | null;
}
export interface PlayerSeasonStats {
    playerId: number;
    playerName: string;
    season: number;
    gamesPlayed: number;
    ppg: number;
    rpg: number;
    apg: number;
    spg: number;
    bpg: number;
    tov: number;
    mpg: number;
    fgPct: number;
    fg3Pct: number;
    ftPct: number;
}

export interface PlayerGameLog {
    gameId: number;
    date: string;
    datetime: string | null;
    opponent: string;
    result: string | null;
    home: boolean;
    played: boolean;
    minutes: string | null;
    points: number | null;
    rebounds: number | null;
    assists: number | null;
    steals: number | null;
    blocks: number | null;
    turnovers: number | null;
    fgm: number | null;
    fga: number | null;
    fg3m: number | null;
    fg3a: number | null;
    ftm: number | null;
    fta: number | null;
}


export interface PlayerPage {
    content: Player[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
}