import type { Game } from "../types/game";
import { formatGameTime } from "../utils/dateUtils";
import { getTeamLogo } from "../utils/teamUtils";
import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import type { PredictionResponse } from "../types/prediction";
import {
    formatGameClock,
    getGameStageLabel
} from "../utils/gameUtils";

interface GameCardProps {
    game: Game;
    spreadHome?: number;
    prediction?: PredictionResponse;
}

export default function GameCard({
    game,
    spreadHome,
    prediction
}: GameCardProps) {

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

    // Resolve the user's saved prediction
    const predictedTeam = prediction?.side === "HOME"
        ? game.homeTeam
        : game.awayTeam;

    const predictedSpread = prediction
        ? prediction.side === "HOME"
            ? prediction.spreadHomeSnapshot
            : -prediction.spreadHomeSnapshot
        : null;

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
            className="block rounded-xl border border-slate-800
                       bg-slate-900 p-3 md:p-6 transition-colors
                       hover:border-orange-500 hover:bg-slate-800"
        >

            {/* Game stage and status */}
            <div className="mb-3 flex items-start gap-2 md:mb-5">
                {/* Indicate that the user has already predicted this game */}
                {isPredictionMode && prediction && (
                    <span className="rounded-md bg-green-500/10
                     px-2 py-1 text-xs font-semibold
                     text-green-400">
                        ✓ Predicted
                    </span>
                )}

                {stageLabel && (
                    <span className="text-xs font-semibold text-amber-400">
                        {stageLabel}
                    </span>
                )}

                <span
                    className={`ml-auto shrink-0 text-sm font-semibold ${game.status === "Final"
                        ? "text-orange-400"
                        : game.status === "Live"
                            ? "text-green-400"
                            : isPostponed
                                ? "text-slate-400"
                                : "text-slate-200"
                        }`}
                >
                    {game.status}
                </span>

            </div>

            {/* Responsive game layout */}
            <div className="grid grid-cols-[1fr_auto_1fr]
                            items-center gap-2
                            md:grid-cols-3 md:gap-3">

                {/* Away team */}
                <div className="flex min-w-0 flex-col items-center
                                gap-1 text-center md:gap-2">

                    <img
                        src={getTeamLogo(game.awayTeamAbbreviation)}
                        alt={`${game.awayTeam} logo`}
                        className="h-12 w-12 bg-transparent
                                   object-contain md:h-16 md:w-16"
                    />

                    <p className="flex flex-wrap items-center
                                  justify-center gap-1
                                  text-xs font-medium text-white
                                  md:text-sm">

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

                    <p className="text-xs text-slate-400 md:text-sm">
                        {game.awayTeamRecord ?? "--"}
                    </p>

                    {/* Display the away team's spread */}
                    {spreadAway !== undefined && (
                        <p className="mt-1 text-base font-bold
                                      text-orange-400
                                      md:mt-2 md:text-lg">
                            {formatSpread(spreadAway)}
                        </p>
                    )}

                </div>

                {/* Game time or score */}
                <div className="text-center">

                    {isPostponed ? (

                        <p className="text-xs font-semibold
                                      text-slate-400 md:text-sm">
                            Postponed
                        </p>

                    ) : game.status === "Upcoming" ? (

                        <p className="whitespace-nowrap text-base
                                      font-bold text-white md:text-xl">
                            {formatGameTime(game.datetime)}
                        </p>

                    ) : (

                        <>
                            <p className="whitespace-nowrap text-lg
                                          font-bold tabular-nums
                                          text-white md:text-2xl">

                                {game.awayScore ?? "-"} : {game.homeScore ?? "-"}

                            </p>

                            {gameClock && (
                                <p className="mt-1 text-xs font-medium
                                              text-orange-400 md:text-sm">
                                    {gameClock}
                                </p>
                            )}
                        </>

                    )}

                </div>

                {/* Home team */}
                <div className="flex min-w-0 flex-col items-center
                                gap-1 text-center md:gap-2">

                    <img
                        src={getTeamLogo(game.homeTeamAbbreviation)}
                        alt={`${game.homeTeam} logo`}
                        className="h-12 w-12 bg-transparent
                                   object-contain md:h-16 md:w-16"
                    />

                    <p className="flex flex-wrap items-center
                                  justify-center gap-1
                                  text-xs font-medium text-white
                                  md:text-sm">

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

                    <p className="text-xs text-slate-400 md:text-sm">
                        {game.homeTeamRecord ?? "--"}
                    </p>

                    {/* Display the home team's spread */}
                    {spreadHome !== undefined && (
                        <p className="mt-1 text-base font-bold
                                      text-orange-400
                                      md:mt-2 md:text-lg">
                            {formatSpread(spreadHome)}
                        </p>
                    )}

                </div>

            </div>

            {/* Display the saved prediction and available action */}
            {isPredictionMode && (
                <div className="mt-3 space-y-2 md:mt-5">

                    {prediction && predictedSpread !== null && (
                        <div className="flex flex-wrap items-center
                            justify-between gap-2 rounded-lg
                            border border-green-500/30
                            bg-green-500/10 px-3 py-2.5">

                            <span className="text-xs text-slate-400">
                                Your Prediction
                            </span>

                            <span className="text-sm font-semibold text-green-400">
                                {predictedTeam} {formatSpread(predictedSpread)}
                            </span>

                        </div>
                    )}

                    <div className={`rounded-lg py-3 text-center
                         text-sm font-semibold transition-colors ${prediction
                            ? "border border-orange-500 text-orange-400"
                            : "bg-orange-500 text-white hover:bg-orange-600"
                        }`}>
                        {prediction
                            ? "Edit Prediction →"
                            : "Make a Prediction →"}
                    </div>

                </div>
            )}

        </Link>
    );
}