import { useEffect, useState } from "react";
import type { Game } from "../types/game";
import type { BoxScore as PlayerBoxScore } from "../types/boxScore";
import { getBoxScore } from "../api/gameApi";
import { getTeamLogo } from "../utils/teamUtils";
import { Link, useLocation } from "react-router-dom";

interface BoxScoreProps {
    game: Game;
}

export default function BoxScore({ game }: BoxScoreProps) {

    const [players, setPlayers] = useState<PlayerBoxScore[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<"away" | "home">("away");

    const location = useLocation();

    const isUnavailable =
        game.status === "Upcoming" ||
        game.status === "Postponed";

    // Load the initial box score
    useEffect(() => {

        if (isUnavailable) return;

        let cancelled = false;

        async function loadBoxScore() {
            try {
                setLoading(true);
                setError(null);

                const data = await getBoxScore(game.id);

                if (!cancelled) {
                    setPlayers(data);
                }

            } catch {
                if (!cancelled) {
                    setError("Failed to load box score");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadBoxScore();

        return () => {
            cancelled = true;
        };

    }, [game.id, game.status, game.boxScoreSynced, isUnavailable]);

    // Refresh unfinished box scores every 30 seconds
    useEffect(() => {

        if (isUnavailable) return;

        if (
            game.status === "Final" &&
            game.boxScoreSynced === true
        ) return;

        let cancelled = false;

        const interval = setInterval(async () => {
            try {
                const data = await getBoxScore(game.id);

                if (!cancelled) {
                    setPlayers(data);
                }

            } catch (error) {
                console.error("Failed to refresh box score:", error);
            }
        }, 30000);

        return () => {
            cancelled = true;
            clearInterval(interval);
        };

    }, [game.id, game.status, game.boxScoreSynced, isUnavailable]);

    if (isUnavailable) return null;

    if (loading) {
        return <div>Loading box score...</div>;
    }

    if (error) {
        return <div className="text-red-400">{error}</div>;
    }

    if (players.length === 0) {
        return (
            <div className="rounded-xl border border-gray-800
                            bg-gray-900 p-4 md:p-6">

                <h2 className="mb-2 text-lg font-semibold">
                    Box Score
                </h2>

                <p className="text-sm text-gray-400">
                    Box score is not available yet.
                </p>

            </div>
        );
    }

    // Separate players by game-time team
    const awayPlayers = players.filter(
        player => player.teamId === game.visitorTeamId
    );

    const homePlayers = players.filter(
        player => player.teamId === game.homeTeamId
    );

    const columns = [
        "MIN", "PTS", "REB", "AST",
        "STL", "BLK", "FG", "3PT", "FT",
        "OREB", "DREB", "TO", "PF", "+/-"
    ];

    // Convert playing time into seconds
    function toSeconds(minutes: string | null): number {
        if (minutes === null) return -1;

        const [mins, secs = 0] = minutes.split(":").map(Number);

        return mins * 60 + secs;
    }

    // Sort players by playing time
    function sortByMinutes(teamPlayers: PlayerBoxScore[]) {
        return [...teamPlayers].sort(
            (a, b) => toSeconds(b.minutes) - toSeconds(a.minutes)
        );
    }

    // Shorten player names for mobile screens
    function formatPlayerName(name: string): string {

        const parts = name.trim().split(/\s+/);

        if (parts.length < 2) return name;

        return `${parts[0].charAt(0)}. ${parts.slice(1).join(" ")}`;
    }

    // Format made and attempted shots
    function formatShooting(
        made: number | null,
        attempted: number | null
    ): string {

        if (made === null || attempted === null) {
            return "--";
        }

        return `${made}-${attempted}`;
    }

    // Render an individual player row
    function renderPlayerRow(player: PlayerBoxScore) {

        const stats = [
            player.minutes ?? "--",
            player.points ?? "--",
            player.rebounds ?? "--",
            player.assists ?? "--",
            player.steals ?? "--",
            player.blocks ?? "--",
            formatShooting(player.fgm, player.fga),
            formatShooting(player.fg3m, player.fg3a),
            formatShooting(player.ftm, player.fta),
            player.offensiveRebounds ?? "--",
            player.defensiveRebounds ?? "--",
            player.turnovers ?? "--",
            player.personalFouls ?? "--"
        ];

        return (
            <tr
                key={player.playerId}
                className="border-b border-gray-800
                           hover:bg-gray-800/50"
            >

                {/* Fixed player name column */}
                <td className="sticky left-0 z-10
                               border-r border-gray-700
                               bg-gray-900 px-2 py-2
                               text-left font-medium
                               md:px-3 md:py-3">

                    <Link
                        to={`/players/${player.playerId}`}
                        state={{ from: location.pathname }}
                        title={player.playerName}
                        className="transition-colors
                                   hover:text-orange-400
                                   hover:underline"
                    >

                        {/* Mobile player name */}
                        <span className="block max-w-[116px]
                                         truncate md:hidden">
                            {formatPlayerName(player.playerName)}
                        </span>

                        {/* Desktop player name */}
                        <span className="hidden whitespace-nowrap md:inline">
                            {player.playerName}
                        </span>

                    </Link>

                    <span className="ml-2 hidden text-xs
                                     text-gray-500 md:inline">
                        {player.position}
                    </span>

                </td>

                {/* Player statistics */}
                {stats.map((stat, index) => (
                    <td
                        key={index}
                        className={`whitespace-nowrap
                                    px-2 py-2 md:px-3 md:py-3 ${index === 1
                                ? "font-semibold text-white"
                                : ""
                            }`}
                    >
                        {stat}
                    </td>
                ))}

                {/* Plus/minus */}
                <td className={`whitespace-nowrap px-2 py-2
                                md:px-3 md:py-3 ${player.plusMinus === null
                        ? "text-gray-400"
                        : player.plusMinus > 0
                            ? "text-green-400"
                            : player.plusMinus < 0
                                ? "text-red-400"
                                : "text-gray-400"
                    }`}>

                    {player.plusMinus === null
                        ? "--"
                        : player.plusMinus > 0
                            ? `+${player.plusMinus}`
                            : player.plusMinus}

                </td>

            </tr>
        );
    }

    // Render a group with its own column headers
    function renderGroup(
        title: string,
        group: PlayerBoxScore[]
    ) {

        if (group.length === 0) return null;

        return (
            <>
                <tr className="bg-gray-800 text-gray-400">

                    <th className="sticky left-0 z-20
                                   whitespace-nowrap border-r
                                   border-gray-700 bg-gray-800
                                   px-2 py-2 text-left
                                   text-[11px] font-semibold
                                   md:px-3 md:text-xs">

                        {title}

                    </th>

                    {columns.map(column => (
                        <th
                            key={column}
                            className="whitespace-nowrap
                                       px-2 py-2 font-semibold
                                       md:px-3"
                        >
                            {column}
                        </th>
                    ))}

                </tr>

                {sortByMinutes(group).map(renderPlayerRow)}

            </>
        );
    }

    // Render the selected team's box score
    function renderTeamTable(
        teamPlayers: PlayerBoxScore[]
    ) {

        const didNotPlay = teamPlayers.filter(
            player => toSeconds(player.minutes) === 0
        );

        const activePlayers = teamPlayers.filter(
            player => toSeconds(player.minutes) !== 0
        );

        const starters = activePlayers.filter(
            player => player.starter === true
        );

        const bench = activePlayers.filter(
            player => player.starter === false
        );

        const unknown = activePlayers.filter(
            player => player.starter === null
        );

        return (
            <div className="min-w-0 overflow-hidden rounded-xl
                            border border-gray-800 bg-gray-900
                            md:p-4">

                {teamPlayers.length === 0 ? (

                    <p className="p-4 text-sm text-gray-400">
                        No player statistics available.
                    </p>

                ) : (

                    <div className="relative w-full overflow-x-auto">

                        <table className="w-full border-separate
                                          border-spacing-0
                                          text-center text-xs
                                          tabular-nums
                                          md:min-w-[1000px]
                                          md:text-sm">

                            <tbody>

                                {renderGroup("STARTERS", starters)}

                                {renderGroup("BENCH", bench)}

                                {renderGroup("UNKNOWN", unknown)}

                            </tbody>

                        </table>

                    </div>

                )}

                {/* Mobile scrolling hint */}
                {teamPlayers.length > 0 && (
                    <p className="px-3 py-2 text-center
                                  text-[11px] text-gray-500
                                  md:hidden">

                        Swipe to view more stats

                    </p>
                )}

                {/* Players with zero recorded minutes */}
                {didNotPlay.length > 0 && (
                    <div className="flex flex-wrap items-center
                                    gap-x-3 gap-y-2
                                    border-t border-gray-800
                                    p-3 text-xs text-gray-400
                                    md:text-sm">

                        <span className="font-semibold">
                            DNP:
                        </span>

                        {didNotPlay.map(player => (
                            <Link
                                key={player.playerId}
                                to={`/players/${player.playerId}`}
                                state={{ from: location.pathname }}
                                className="transition-colors
                                           hover:text-orange-400
                                           hover:underline"
                            >
                                {player.playerName}
                            </Link>
                        ))}

                    </div>
                )}

            </div>
        );
    }

    return (
        <div className="min-w-0 space-y-3 md:space-y-4">

            <h2 className="text-lg font-semibold md:text-xl">
                Box Score
            </h2>

            {/* Responsive team selector */}
            <div className="flex gap-1 rounded-xl
                            bg-gray-900 p-1">

                <button
                    type="button"
                    onClick={() => setActiveTab("away")}
                    className={`flex min-w-0 flex-1
                                items-center justify-center
                                gap-2 rounded-lg px-2 py-2
                                text-sm transition-colors
                                md:px-4 md:py-3 md:text-base ${activeTab === "away"
                            ? "bg-gray-700 font-semibold text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                >

                    <img
                        src={getTeamLogo(game.awayTeamAbbreviation)}
                        alt={game.awayTeam}
                        className="h-6 w-6 object-contain
                                   md:h-8 md:w-8"
                    />

                    {game.awayTeam}

                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab("home")}
                    className={`flex min-w-0 flex-1
                                items-center justify-center
                                gap-2 rounded-lg px-2 py-2
                                text-sm transition-colors
                                md:px-4 md:py-3 md:text-base ${activeTab === "home"
                            ? "bg-gray-700 font-semibold text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                >

                    <img
                        src={getTeamLogo(game.homeTeamAbbreviation)}
                        alt={game.homeTeam}
                        className="h-6 w-6 object-contain
                                   md:h-8 md:w-8"
                    />

                    {game.homeTeam}

                </button>

            </div>

            {/* Selected team box score */}
            {renderTeamTable(
                activeTab === "away" ? awayPlayers : homePlayers
            )}

        </div>
    );
}