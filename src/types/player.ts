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
    teamName: string | null;
    teamAbbreviation: string | null;
    draftYear: number | null;
    draftRound: number | null;
    draftNumber: number | null;
    imageUrl: string | null;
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