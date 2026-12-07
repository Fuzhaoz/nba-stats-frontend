import type { Game } from "../types/game";

// Check whether a game involves a favorite team
export function isFavoriteGame(
    game: Game,
    isFavoriteTeam: (teamId: number) => boolean
): boolean {

    return (
        isFavoriteTeam(game.homeTeamId) ||
        isFavoriteTeam(game.visitorTeamId)
    );
}

// Prioritize games involving favorite teams
export function sortFavoriteGames(
    games: Game[],
    isFavoriteTeam: (teamId: number) => boolean
): Game[] {

    return [...games].sort((a, b) => {

        const aFavorite = isFavoriteGame(a, isFavoriteTeam);
        const bFavorite = isFavoriteGame(b, isFavoriteTeam);

        // Move favorite games to the front
        return Number(bFavorite) - Number(aFavorite);
    });
}