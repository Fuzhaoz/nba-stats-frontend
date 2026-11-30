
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

    return (
        <section className="space-y-5 rounded-2xl border border-gray-800 bg-gray-950 p-5 md:p-6">

            {/* Section heading */}
            <div className="flex flex-wrap items-center justify-between gap-2">

                <h2 className="text-xl font-bold text-white">
                    {showAll ? "Game Logs" : "Last 5 Games"}
                </h2>

                <span className="text-sm text-gray-400">
                    {seasonLabel} Season
                </span>

            </div>

            {visibleGames.length === 0 ? (
                <p className="text-sm text-gray-400">
                    No games available.
                </p>
            ) : (
                <div className="overflow-x-auto">

                    <table className="w-full whitespace-nowrap text-sm">

                        {/* Table heading */}
                        <thead className="border-b border-gray-800 text-gray-400">
                        <tr>
                            {columns.map(column => (
                                <th
                                    key={column}
                                    className="px-3 py-3 text-left font-medium"
                                >
                                    {column}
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
                                    <td className="px-3 py-4">
                                        <Link
                                            to={`/games/${game.gameId}`}
                                            state={{ from: location.pathname }}
                                            className="hover:underline"
                                        >
                                            {game.datetime
                                                ? formatGameDate(game.datetime)
                                                : game.date}
                                        </Link>
                                    </td>

                                    {/* Opponent */}
                                    <td className="px-3 py-4">
                                        <div className="flex items-center gap-2">

                                                <span className="text-gray-400">
                                                    {game.home ? "vs" : "@"}
                                                </span>

                                            {opponentLogo && (
                                                <img
                                                    src={opponentLogo}
                                                    alt={game.opponent}
                                                    className="h-7 w-7 object-contain"
                                                />
                                            )}

                                            <span>
                                                    {game.opponent}
                                                </span>

                                        </div>
                                    </td>

                                    {/* Game result */}
                                    <td className={`px-3 py-4 font-semibold ${
                                        game.result === "W"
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
                                            className="px-3 py-4 text-center text-gray-500"
                                        >
                                            DNP
                                        </td>
                                    ) : (
                                        <>
                                            <td className="px-3 py-4">
                                                {game.minutes ?? "—"}
                                            </td>

                                            <td className="px-3 py-4 font-bold">
                                                {game.points ?? "—"}
                                            </td>

                                            <td className="px-3 py-4">
                                                {game.rebounds ?? "—"}
                                            </td>

                                            <td className="px-3 py-4">
                                                {game.assists ?? "—"}
                                            </td>

                                            <td className="px-3 py-4">
                                                {game.steals ?? "—"}
                                            </td>

                                            <td className="px-3 py-4">
                                                {game.blocks ?? "—"}
                                            </td>

                                            <td className="px-3 py-4">
                                                {game.turnovers ?? "—"}
                                            </td>

                                            <td className="px-3 py-4">
                                                {formatShooting(game.fgm, game.fga)}
                                            </td>

                                            <td className="px-3 py-4">
                                                {formatShooting(game.fg3m, game.fg3a)}
                                            </td>

                                            <td className="px-3 py-4">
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
                    className="w-full rounded-lg border border-gray-800 py-3 text-sm font-medium text-gray-300 transition hover:bg-gray-900 hover:text-white"
                >
                    {showAll
                        ? "Show Less"
                        : `Show All Games (${games.length})`}
                </button>
            )}

        </section>
    );
}
