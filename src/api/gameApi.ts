import type { BoxScore } from "../types/boxScore";
import type { GameDetail, GameMatchup } from "../types/gameDetail";
import { apiRequest } from "./apiClient";
import {
    getTodayDate,
    getLocalDateRange
} from "../utils/dateUtils";
import type { Game, PredictableGame, SeasonType } from "../types/game";
import type { PlayerInjury } from "../types/playerInjury";

interface GameDTO {

    gameId: number;
    date: string;
    status: string;
    homeTeamName: string;
    homeTeamAbbreviation: string;
    homeTeamScore: number | null;
    visitorTeamName: string;
    visitorTeamAbbreviation: string;
    visitorTeamScore: number | null;
    datetime: string;
    homeTeamId: number;
    visitorTeamId: number;
    // Quarter scores
    homeQ1: number | null;
    homeQ2: number | null;
    homeQ3: number | null;
    homeQ4: number | null;

    visitorQ1: number | null;
    visitorQ2: number | null;
    visitorQ3: number | null;
    visitorQ4: number | null;

    // Overtime scores
    homeOt1: number | null;
    homeOt2: number | null;
    homeOt3: number | null;

    visitorOt1: number | null;
    visitorOt2: number | null;
    visitorOt3: number | null;

    postseason: boolean | null;
    // Game classification from the backend
    seasonType: SeasonType | null;
    istStage: string | null;
    winner: string | null;
    boxScoreSynced: boolean | null;
    period: number | null;
    time: string | null;
}
// Raw predictable game response from the backend
interface PredictableGameDTO {
    game: GameDTO;
    spreadHome: number;
}

interface GameDetailDTO {
    game: GameDTO;
    matchup: GameMatchup | null;
    spreadHome: number | null;
    predictionOpen: boolean;
    homeInjuries: PlayerInjury[];
    visitorInjuries: PlayerInjury[];
    highlightVideoId?: string | null;
}

const BASE_URL = "/api/games";

export async function getTodayGames(): Promise<Game[]> {
    return getGamesByDate(getTodayDate());
}
export async function getGamesByDate(
    date: string
): Promise<Game[]> {

    const { from, to } = getLocalDateRange(date);

    const data = await apiRequest<GameDTO[]>(
        `${BASE_URL}/range?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`
    );

    return data.map(mapGame);
}

function mapGame(game: GameDTO): Game {
    return {
        id: game.gameId,
        date: game.date,
        status:
            game.status === "Final"
                ? "Final"
                : game.status === "Live"
                    ? "Live"
                    : game.status === "Postponed"
                        ? "Postponed"
                        : "Upcoming",
        period: game.period,
        time: game.time,

        homeTeam: game.homeTeamName,
        homeTeamAbbreviation: game.homeTeamAbbreviation,
        homeScore: game.homeTeamScore,

        awayTeam: game.visitorTeamName,
        awayTeamAbbreviation: game.visitorTeamAbbreviation,
        awayScore: game.visitorTeamScore,

        datetime: game.datetime,
        homeTeamId: game.homeTeamId,
        visitorTeamId: game.visitorTeamId,

        // Quarter scores
        homeQ1: game.homeQ1,
        homeQ2: game.homeQ2,
        homeQ3: game.homeQ3,
        homeQ4: game.homeQ4,

        awayQ1: game.visitorQ1,
        awayQ2: game.visitorQ2,
        awayQ3: game.visitorQ3,
        awayQ4: game.visitorQ4,

        // Overtime scores
        homeOt1: game.homeOt1,
        homeOt2: game.homeOt2,
        homeOt3: game.homeOt3,

        awayOt1: game.visitorOt1,
        awayOt2: game.visitorOt2,
        awayOt3: game.visitorOt3,

        postseason: game.postseason,
        seasonType: game.seasonType,
        istStage: game.istStage,
        winner: game.winner,
        boxScoreSynced: game.boxScoreSynced
    };
}

export async function getTeamGames(
    teamId: number,
    season: number
): Promise<Game[]> {

    const data = await apiRequest<GameDTO[]>(
        `${BASE_URL}/team/${teamId}?season=${season}`
    );

    return data.map(mapGame);
}
// Fetch game details and map the backend response
// to the frontend model
export async function getGameDetail(
    gameId: number
): Promise<GameDetail> {

    const data = await apiRequest<GameDetailDTO>(
        `${BASE_URL}/${gameId}/detail`
    );

    return {
        game: mapGame(data.game),
        matchup: data.matchup,
        spreadHome: data.spreadHome,
        predictionOpen: data.predictionOpen,
        homeInjuries: data.homeInjuries,
        visitorInjuries: data.visitorInjuries,
        highlightVideoId: data.highlightVideoId ?? null
    };
}

export async function getBoxScore(
    gameId: number
): Promise<BoxScore[]> {

    return apiRequest<BoxScore[]>(
        `${BASE_URL}/${gameId}/box-score`
    );
}

export async function getPredictableGames(
    from: string,
    to: string
): Promise<PredictableGame[]> {

    // Fetch predictable games from the backend
    const data = await apiRequest<PredictableGameDTO[]>(
        `${BASE_URL}/predictable?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`
    );

    // Convert backend DTOs into frontend models
    return data.map(item => ({
        game: mapGame(item.game),
        spreadHome: item.spreadHome
    }));
}