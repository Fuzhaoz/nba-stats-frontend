import { useState } from "react";
import type { PlayerGameLog } from "../../types/player";
import { getTeamLogo } from "../../utils/teamUtils";
import { formatGameDate } from "../../utils/dateUtils";
import { Link, useLocation } from "react-router-dom";

interface PlayerGameLogsProps {
    games: PlayerGameLog[];
    season: number;
}

export default function PlayerGameLogs({
    games,
    season
}: PlayerGameLogsProps) {

    const [showAll, setShowAll] = useState(false);

    const defaultLimit = 5;
    const location = useLocation();

    // Get the latest five games in which the player appeared.
    const recentGames = games
        .filter(game => game.played)
        .slice(0, defaultLimit);

    // Display all records when expanded.
    const visibleGames = showAll ? games : recentGames;

    const columns = [
        "Date",
        "OPP",
        "Result",
        "MIN",
        "PTS",
        "REB",
        "AST",
        "STL",
        "BLK",
        "TOV",
        "FG",
        "3PT",
        "FT"
    ];

    const seasonLabel =
        `${season}-${String(season + 1).slice(-2)}`;

    const cellClass = "px-2 py-2 md:px-3 md:py-4";

    // Format made and attempted shots.
    function formatShooting(
        made: number | null,
        attempted: number | null
    ): string {

        if (made == null || attempted == null) {
            return "—";
        }

        return `${made}-${attempted}`;
    }

    // Display a compact date on mobile screens.
    function formatShortDate(date: string): string {
        return date.slice(5, 10).replace("-", "/");
    }

    return (
        <section className="min-w-0 space-y-3 rounded-2xl border border-gray-800 bg-gray-950 p-3 md:space-y-5 md:p-6">

            {/* Section heading */}
            <div className="flex flex-wrap items-center justify-between gap-1 md:gap-2">

                <h2 className="text-base font-bold text-white md:text-xl">
                    {showAll ? "Game Logs" : "Last 5 Games"}
                </h2>

                <span className="text-xs text-gray-400 md:text-sm">
                    {seasonLabel} Season
                </span>

            </div>

            {visibleGames.length === 0 ? (
                <p className="text-sm text-gray-400">
                    No games available.
                </p>
            ) : (
                <div className="w-full min-w-0 overflow-x-auto">

                    <table className="w-full min-w-max whitespace-nowrap text-xs tabular-nums md:text-sm">

                        {/* Table heading */}
                        <thead className="border-b border-gray-800 text-gray-400">
                            <tr>
                                {columns.map(column => (
                                    <th
                                        key={column}
                                        className="px-2 py-2 text-left font-medium md:px-3 md:py-3"
                                    >
                                        {column === "Result" ? (
                                            <>
                                                <span className="md:hidden">
                                                    W/L
                                                </span>
                                                <span className="hidden md:inline">
                                                    Result
                                                </span>
                                            </>
                                        ) : column}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Game records */}
                        <tbody className="divide-y divide-gray-800">

                            {visibleGames.map(game => {

                                const opponentLogo =
                                    getTeamLogo(game.opponent);

                                return (
                                    <tr
                                        key={game.gameId}
                                        className="text-white transition hover:bg-gray-900"
                                    >

                                        {/* Game date */}
                                        <td className={cellClass}>
                                            <Link
                                                to={`/games/${game.gameId}`}
                                                state={{ from: location.pathname }}
                                                className="hover:underline"
                                            >
                                                <span className="md:hidden">
                                                    {formatShortDate(game.date)}
                                                </span>

                                                <span className="hidden md:inline">
                                                    {game.datetime
                                                        ? formatGameDate(game.datetime)
                                                        : game.date}
                                                </span>
                                            </Link>
                                        </td>

                                        {/* Opponent */}
                                        <td className={cellClass}>
                                            <div className="flex items-center gap-1 md:gap-2">

                                                <span className="text-gray-400">
                                                    {game.home ? "vs" : "@"}
                                                </span>

                                                {opponentLogo && (
                                                    <img
                                                        src={opponentLogo}
                                                        alt={game.opponent}
                                                        className="h-5 w-5 shrink-0 object-contain md:h-7 md:w-7"
                                                    />
                                                )}

                                                <span>
                                                    {game.opponent}
                                                </span>

                                            </div>
                                        </td>

                                        {/* Game result */}
                                        <td className={`${cellClass} font-semibold ${game.result === "W"
                                                ? "text-green-400"
                                                : game.result === "L"
                                                    ? "text-red-400"
                                                    : "text-gray-400"
                                            }`}>
                                            {game.result ?? "—"}
                                        </td>

                                        {/* Player statistics */}
                                        {!game.played ? (
                                            <td
                                                colSpan={10}
                                                className={`${cellClass} text-center text-gray-500`}
                                            >
                                                DNP
                                            </td>
                                        ) : (
                                            <>
                                                <td className={cellClass}>
                                                    {game.minutes ?? "—"}
                                                </td>

                                                <td className={`${cellClass} font-bold`}>
                                                    {game.points ?? "—"}
                                                </td>

                                                <td className={cellClass}>
                                                    {game.rebounds ?? "—"}
                                                </td>

                                                <td className={cellClass}>
                                                    {game.assists ?? "—"}
                                                </td>

                                                <td className={cellClass}>
                                                    {game.steals ?? "—"}
                                                </td>

                                                <td className={cellClass}>
                                                    {game.blocks ?? "—"}
                                                </td>

                                                <td className={cellClass}>
                                                    {game.turnovers ?? "—"}
                                                </td>

                                                <td className={cellClass}>
                                                    {formatShooting(game.fgm, game.fga)}
                                                </td>

                                                <td className={cellClass}>
                                                    {formatShooting(game.fg3m, game.fg3a)}
                                                </td>

                                                <td className={cellClass}>
                                                    {formatShooting(game.ftm, game.fta)}
                                                </td>
                                            </>
                                        )}

                                    </tr>
                                );
                            })}

                        </tbody>

                    </table>

                </div>
            )}

            {/* Expand or collapse game logs */}
            {games.length > recentGames.length && (
                <button
                    type="button"
                    aria-expanded={showAll}
                    onClick={() => setShowAll(previous => !previous)}
                    className="w-full rounded-lg border border-gray-800 py-2 text-xs font-medium text-gray-300 transition hover:bg-gray-900 hover:text-white md:py-3 md:text-sm"
                >
                    {showAll
                        ? "Show Less"
                        : `Show All Games (${games.length})`}
                </button>
            )}

        </section>
    );
}