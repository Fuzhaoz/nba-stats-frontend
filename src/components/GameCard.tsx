
import type { Game } from "../types/game";
import { formatGameTime } from "../utils/dateUtils";
import { getTeamLogo } from "../utils/teamUtils";
import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import {
    formatGameClock,
    getGameStageLabel
} from "../utils/gameUtils";


interface GameCardProps {
    game: Game;
    spreadHome?: number;
}

export default function GameCard({ game,
    spreadHome }: GameCardProps) {

    // Access the favorite team checker
    const { isFavoriteTeam } = useFavorites();
    const location = useLocation();
    const gameClock = formatGameClock(game);
    // Get the special game stage label
    const stageLabel = getGameStageLabel(game);
    const isPostponed = game.status === "Postponed";
    // Calculate the away team's spread
    const spreadAway =
        spreadHome !== undefined ? -spreadHome : undefined;
    // Determine whether prediction mode is enabled
    const isPredictionMode = spreadHome !== undefined;

    // Format positive and negative spread values
    function formatSpread(spread: number): string {
        return spread > 0 ? `+${spread}` : String(spread);
    }

    return (
        <Link
            to={`/games/${game.id}`}
            state={{
                from: location.pathname + location.search
            }}
            className="block rounded-xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-orange-500 hover:bg-slate-800"
        >

            <div className="mb-5 flex items-start gap-2">

                {/* Display the label only for special games */}
                {stageLabel && (
                    <span className="text-xs font-semibold text-amber-400">
                        {stageLabel}
                    </span>
                )}

                {/* Game status */}
                <span className={`ml-auto shrink-0 text-sm font-semibold ${isPostponed ? "text-slate-400" : "text-orange-40f0"
                    }`}>
                    {game.status}
                </span>

            </div>

            <div className="grid grid-cols-3 items-center gap-3">

                {/* Away team */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <img
                        src={getTeamLogo(game.awayTeamAbbreviation)}
                        alt={`${game.awayTeam} logo`}
                        className="h-16 w-16 bg-transparent object-contain"
                    />

                    <p className="flex items-center justify-center gap-1 text-sm font-medium text-white">
                        {game.awayTeam}

                        {/* Highlight the favorite away team */}
                        {isFavoriteTeam(game.visitorTeamId) && (
                            <Star
                                size={14}
                                className="shrink-0 text-orange-500"
                                fill="currentColor"
                                aria-label="Favorite team"
                            />
                        )}
                    </p>

                    <p className="text-sm text-slate-400">
                        {game.awayTeamRecord ?? "--"}
                    </p>
                    {/* Display the away team's spread when available */}
                    {spreadAway !== undefined && (
                        <p className="mt-2 text-lg font-bold text-orange-400">
                            {formatSpread(spreadAway)}
                        </p>
                    )}
                </div>

                {/* Game time or score */}
                <div className="text-center">
                    {isPostponed ? (
                        <p className="text-sm font-semibold text-slate-400">
                            Postponed
                        </p>
                    ) : game.status === "Upcoming" ? (
                        <p className="text-xl font-bold text-white">
                            {formatGameTime(game.datetime)}
                        </p>
                    ) : (
                        <>
                            <p className="text-2xl font-bold text-white">
                                {game.awayScore ?? "-"} : {game.homeScore ?? "-"}
                            </p>

                            {gameClock && (
                                <p className="mt-1 text-sm font-medium text-orange-400">
                                    {gameClock}
                                </p>
                            )}
                        </>
                    )}
                </div>

                {/* Home team */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <img
                        src={getTeamLogo(game.homeTeamAbbreviation)}
                        alt={`${game.homeTeam} logo`}
                        className="h-16 w-16 bg-transparent object-contain"
                    />

                    <p className="flex items-center justify-center gap-1 text-sm font-medium text-white">
                        {game.homeTeam}

                        {/* Highlight the favorite home team */}
                        {isFavoriteTeam(game.homeTeamId) && (
                            <Star
                                size={14}
                                className="shrink-0 text-orange-500"
                                fill="currentColor"
                                aria-label="Favorite team"
                            />
                        )}
                    </p>

                    <p className="text-sm text-slate-400">
                        {game.homeTeamRecord ?? "--"}
                    </p>
                    {/* Display the home team's spread when available */}
                    {spreadHome !== undefined && (
                        <p className="mt-2 text-lg font-bold text-orange-400">
                            {formatSpread(spreadHome)}
                        </p>
                    )}
                </div>

            </div>
            {/* Show the prediction action only in prediction mode */}
            {isPredictionMode && (
                <div className="mt-5 rounded-lg bg-orange-500 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-orange-600">
                    Make a Prediction →
                </div>
            )}
        </Link>
    );
}
