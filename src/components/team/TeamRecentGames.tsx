import { Link, useLocation } from "react-router-dom";
import type { RecentGame } from "../../api/teamApi";
import { getTeamLogo } from "../../utils/teamUtils";
import { formatGameDate } from "../../utils/dateUtils";

interface TeamRecentGamesProps {
    teamId: number;
    recentGames: RecentGame[];
}

export default function TeamRecentGames({
    teamId,
    recentGames,
}: TeamRecentGamesProps) {

    const location = useLocation();

    const recentWins = recentGames.filter((game) => {
        const isHome = game.homeTeamId === teamId;

        const teamScore = isHome
            ? game.homeTeamScore
            : game.visitorTeamScore;

        const opponentScore = isHome
            ? game.visitorTeamScore
            : game.homeTeamScore;

        return (
            teamScore != null &&
            opponentScore != null &&
            teamScore > opponentScore
        );
    }).length;

    const recentLosses = recentGames.length - recentWins;

    // Remove the year from the formatted date on mobile.
    function formatShortDate(datetime: string) {
        return formatGameDate(datetime).replace(/,\s*\d{4}$/, "");
    }

    return (
        <section className="min-w-0 space-y-3 md:space-y-4">

            <h2 className="text-lg font-bold text-white md:text-2xl">
                Last 5 Games
            </h2>

            <div className="rounded-2xl border border-gray-800 bg-gray-900 p-3 md:p-6">

                {recentGames.length > 0 ? (
                    <>
                        {/* Recent Form */}
                        <div className="mb-3 flex flex-wrap items-center gap-2 md:mb-6 md:gap-3">

                            <span className="text-xs text-gray-400 md:text-sm">
                                Recent Form
                            </span>

                            <div className="flex gap-1 md:gap-2">
                                {[...recentGames].reverse().map((game) => {

                                    const isHome = game.homeTeamId === teamId;

                                    const teamScore = isHome
                                        ? game.homeTeamScore
                                        : game.visitorTeamScore;

                                    const opponentScore = isHome
                                        ? game.visitorTeamScore
                                        : game.homeTeamScore;

                                    const isWin =
                                        teamScore != null &&
                                        opponentScore != null &&
                                        teamScore > opponentScore;

                                    return (
                                        <span
                                            key={game.gameId}
                                            className={`flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold md:h-7 md:w-7 ${isWin
                                                    ? "bg-emerald-500/15 text-emerald-400"
                                                    : "bg-red-500/15 text-red-400"
                                                }`}
                                        >
                                            {isWin ? "W" : "L"}
                                        </span>
                                    );
                                })}
                            </div>

                            <span className="ml-auto whitespace-nowrap text-xs font-semibold text-white md:text-sm">
                                {recentWins}–{recentLosses}
                            </span>

                        </div>

                        {/* Game List */}
                        <div className="divide-y divide-gray-800">

                            {recentGames.map((game) => {

                                const isHome = game.homeTeamId === teamId;

                                const opponentName = isHome
                                    ? game.visitorTeamName
                                    : game.homeTeamName;

                                const opponentAbbreviation = isHome
                                    ? game.visitorTeamAbbreviation
                                    : game.homeTeamAbbreviation;

                                const teamScore = isHome
                                    ? game.homeTeamScore
                                    : game.visitorTeamScore;

                                const opponentScore = isHome
                                    ? game.visitorTeamScore
                                    : game.homeTeamScore;

                                const isWin =
                                    teamScore != null &&
                                    opponentScore != null &&
                                    teamScore > opponentScore;

                                return (
                                    <Link
                                        key={game.gameId}
                                        to={`/games/${game.gameId}`}
                                        state={{
                                            from: location.pathname + location.search
                                        }}
                                        className="flex min-w-0 items-center justify-between gap-2 rounded-lg px-1 py-3 transition-colors hover:bg-gray-800/60 md:gap-4 md:px-3 md:py-4"
                                    >

                                        {/* Date - Mobile */}
                                        <span className="w-12 shrink-0 whitespace-nowrap text-xs text-gray-400 md:hidden">
                                            {formatShortDate(game.datetime)}
                                        </span>

                                        {/* Date - Desktop */}
                                        <span className="hidden w-24 shrink-0 text-xs text-gray-400 md:block">
                                            {formatGameDate(game.datetime)}
                                        </span>

                                        {/* Opponent */}
                                        <div className="flex min-w-0 flex-1 items-center gap-1 md:gap-3">

                                            <img
                                                src={getTeamLogo(opponentAbbreviation)}
                                                alt={`${opponentName} logo`}
                                                className="h-6 w-6 shrink-0 object-contain md:h-9 md:w-9"
                                            />

                                            <div className="min-w-0">

                                                <p className="whitespace-nowrap text-xs font-semibold text-white md:text-sm">
                                                    {isHome ? "vs" : "@"} {opponentAbbreviation}
                                                </p>

                                                {/* Full team name - Desktop only */}
                                                <p className="hidden text-xs text-gray-400 md:block">
                                                    {opponentName}
                                                </p>

                                            </div>

                                        </div>

                                        {/* Score */}
                                        <span className="shrink-0 whitespace-nowrap text-xs font-semibold tabular-nums text-white md:text-sm">
                                            {teamScore ?? "—"} - {opponentScore ?? "—"}
                                        </span>

                                        {/* Win / Loss */}
                                        <span
                                            className={`w-6 shrink-0 rounded-md py-1 text-center text-xs font-bold md:w-8 ${isWin
                                                    ? "bg-emerald-500/15 text-emerald-400"
                                                    : "bg-red-500/15 text-red-400"
                                                }`}
                                        >
                                            {isWin ? "W" : "L"}
                                        </span>

                                    </Link>
                                );
                            })}

                        </div>
                    </>
                ) : (
                    <p className="text-sm text-gray-400">
                        No recent games available.
                    </p>
                )}

            </div>

        </section>
    );
}