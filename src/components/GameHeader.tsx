import type { Game } from "../types/game";
import { Link } from "react-router-dom";
import { getTeamLogo } from "../utils/teamUtils";
import {
    formatGameTime,
    formatGameDate
} from "../utils/dateUtils";
import {
    formatGameClock,
    getGameStageLabel
} from "../utils/gameUtils";

interface GameHeaderProps {
    game: Game;
}

export default function GameHeader({ game }: GameHeaderProps) {

    const isUpcoming = game.status === "Upcoming";
    const isFinal = game.status === "Final";
    const isPostponed = game.status === "Postponed";

    const gameClock = formatGameClock(game);

    // Determine the game stage label
    const stageLabel =
        getGameStageLabel(game) ??
        (game.postseason ? "Playoffs" : "Regular Season");

    const homeWins =
        isFinal &&
        game.homeScore !== null &&
        game.awayScore !== null &&
        game.homeScore > game.awayScore;

    const awayWins =
        isFinal &&
        game.homeScore !== null &&
        game.awayScore !== null &&
        game.awayScore > game.homeScore;

    return (
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-3 md:p-6">

            {/* Game information */}
            <div className="mb-3 flex items-center justify-between gap-2 md:mb-6">

                <div className="min-w-0 text-xs text-gray-400 md:text-sm">
                    {formatGameDate(game.datetime)} · {stageLabel}
                </div>

                <span className={`shrink-0 text-xs font-semibold md:text-sm ${isFinal
                        ? "text-orange-400"
                        : game.status === "Live"
                            ? "text-green-400"
                            : isPostponed
                                ? "text-slate-400"
                                : "text-slate-200"
                    }`}>
                    {game.status.toUpperCase()}
                </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:grid-cols-3">

                {/* Away team */}
                {/* Link to the away team's detail page */}
                <Link
                    to={`/teams/${game.visitorTeamId}`}
                    className="group flex min-w-0 flex-col items-center
               gap-1 md:gap-2"
                >
                    <img
                        src={getTeamLogo(game.awayTeamAbbreviation)}
                        alt={game.awayTeam}
                        className="h-12 w-12 object-contain transition-transform
                   group-hover:scale-110 md:h-24 md:w-24"
                    />

                    <h2 className="text-center text-base font-bold leading-tight
                   transition-colors group-hover:text-orange-400
                   md:text-xl">
                        {game.awayTeam}
                    </h2>

                    <div className="flex items-center gap-1 text-xs
                    text-gray-400 md:gap-2 md:text-sm">
                        <span>{game.awayTeamRecord ?? "--"}</span>
                        <span className="text-gray-600">·</span>
                        <span className="text-[10px] md:text-xs">
                            AWAY
                        </span>
                    </div>
                </Link>

                {/* Score or start time */}
                <div className="flex flex-col items-center gap-1 md:gap-2">

                    {isPostponed ? (
                        <span className="text-sm font-semibold text-gray-400 md:text-xl">
                            Postponed
                        </span>
                    ) : isUpcoming ? (
                        <>
                            <div className="whitespace-nowrap text-xl font-bold md:text-2xl">
                                {formatGameTime(game.datetime)}
                            </div>

                            <span className="text-xs text-gray-400 md:text-sm">
                                Scheduled
                            </span>
                        </>
                    ) : (
                        <div className="flex items-center gap-1.5 whitespace-nowrap text-2xl font-bold tabular-nums md:gap-3 md:text-5xl">

                            <span className={
                                isFinal && !awayWins
                                    ? "text-gray-500"
                                    : "text-white"
                            }>
                                {game.awayScore ?? "-"}
                            </span>

                            <span className="text-gray-500">-</span>

                            <span className={
                                isFinal && !homeWins
                                    ? "text-gray-500"
                                    : "text-white"
                            }>
                                {game.homeScore ?? "-"}
                            </span>
                        </div>
                    )}

                    {gameClock && (
                        <span className="text-xs font-medium text-orange-400 md:text-sm">
                            {gameClock}
                        </span>
                    )}
                </div>

                {/* Link to the home team's detail page */}
                <Link
                    to={`/teams/${game.homeTeamId}`}
                    className="group flex min-w-0 flex-col items-center
               gap-1 md:gap-2"
                >
                    <img
                        src={getTeamLogo(game.homeTeamAbbreviation)}
                        alt={game.homeTeam}
                        className="h-12 w-12 object-contain transition-transform
                   group-hover:scale-110 md:h-24 md:w-24"
                    />

                    <h2 className="text-center text-base font-bold leading-tight
                   transition-colors group-hover:text-orange-400
                   md:text-xl">
                        {game.homeTeam}
                    </h2>

                    <div className="flex items-center gap-1 text-xs
                    text-gray-400 md:gap-2 md:text-sm">
                        <span>{game.homeTeamRecord ?? "--"}</span>
                        <span className="text-gray-600">·</span>
                        <span className="text-[10px] md:text-xs">
                            HOME
                        </span>
                    </div>
                </Link>

            </div>
        </div>
    );
}