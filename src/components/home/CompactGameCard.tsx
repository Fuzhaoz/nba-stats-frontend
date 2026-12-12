import type { Game } from "../../types/game";
import { getTeamLogo } from "../../utils/teamUtils";
import { formatGameTime } from "../../utils/dateUtils";
import {
    formatGameClock,
    getGameStageLabel
} from "../../utils/gameUtils";
import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";
import { useFavorites } from "../../hooks/useFavorites";

interface CompactGameCardProps {
    game: Game;
}

export default function CompactGameCard({
    game
}: CompactGameCardProps) {

    const { isFavoriteTeam } = useFavorites();

    // Determine whether scores should be displayed
    const showScore =
        game.status === "Live" || game.status === "Final";

    // Format the current game clock
    const gameClock = formatGameClock(game);
    const stageLabel = getGameStageLabel(game);
    const location = useLocation();

    return (
        <Link
            to={`/games/${game.id}`}
            state={{
                from: location.pathname + location.search
            }}
            className="block space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4 transition-colors hover:border-orange-500 hover:bg-slate-800"
        >
            {/* Display special game stages */}
            {stageLabel && (
                <p className="text-xs font-semibold text-amber-400">
                    {stageLabel}
                </p>
            )}
            {/* 1. Game status and time */}
            <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-orange-400">
                    {game.status}
                </span>

                <span className="text-slate-400">
                    {game.status === "Upcoming"
                        ? formatGameTime(game.datetime)
                        : gameClock}
                </span>
            </div>

            {/* 2. Away team */}
            <div className="flex items-center gap-3">
                <img
                    src={getTeamLogo(game.awayTeamAbbreviation)}
                    alt={game.awayTeam}
                    className="h-9 w-9 object-contain"
                />

                <div>
                    <div className="font-semibold">
                        <p className="flex items-center gap-2 font-semibold">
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
                    </div>
                    <p className="text-xs text-slate-400">
                        {game.awayTeamRecord ?? "--"}
                    </p>
                </div>

                {/* Away team score */}
                {showScore && (
                    <span className="ml-auto text-xl font-bold">
                        {game.awayScore ?? "-"}
                    </span>
                )}
            </div>

            {/* 3. Home team */}
            <div className="flex items-center gap-3">
                <img
                    src={getTeamLogo(game.homeTeamAbbreviation)}
                    alt={game.homeTeam}
                    className="h-9 w-9 object-contain"
                />

                <div>
                    <p className="flex items-center gap-2 font-semibold">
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
                    <p className="text-xs text-slate-400">
                        {game.homeTeamRecord ?? "--"}
                    </p>
                </div>

                {/* Home team score */}
                {showScore && (
                    <span className="ml-auto text-xl font-bold">
                        {game.homeScore ?? "-"}
                    </span>
                )}
            </div>

        </Link>
    );
}