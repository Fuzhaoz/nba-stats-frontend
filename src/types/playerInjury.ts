export interface PlayerInjury {
    playerId: number;
    firstName: string;
    lastName: string;
    nbaPlayerId: number | null;
    jerseyNumber: string | null;
    teamId: number | null;
    status: string;
    description: string | null;
    returnDate: string | null;
    updatedAt: string;
}