import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Trophy } from "lucide-react";

import { getLeaderboard } from "../../api/predictionApi";
import { getPredictableGames } from "../../api/gameApi";

import type { LeaderboardResponse } from "../../types/prediction";
import type { PredictableGame } from "../../types/game";

import {
    getTodayDate,
    getLocalDateRange,
    addDays,
    formatGameTime,
    formatGameDate
} from "../../utils/dateUtils";

import { getTeamLogo } from "../../utils/teamUtils";

export default function PredictionChallengePreview() {

    const location = useLocation();

    // Leaderboard state
    const [leaderboard, setLeaderboard] =
        useState<LeaderboardResponse[]>([]);

    const [leaderboardLoading, setLeaderboardLoading] = useState(true);

    const [leaderboardError, setLeaderboardError] =
        useState<string | null>(null);

    // Predictable games state
    const [games, setGames] = useState<PredictableGame[]>([]);
    const [gamesLoading, setGamesLoading] = useState(true);
    const [gamesError, setGamesError] = useState<string | null>(null);

    // Load leaderboard
    useEffect(() => {
        let cancelled = false;

        async function loadLeaderboard() {
            try {
                const data = await getLeaderboard();

                if (!cancelled) {
                    setLeaderboard(data);
                }
            } catch {
                if (!cancelled) {
                    setLeaderboardError("Failed to load leaderboard.");
                }
            } finally {
                if (!cancelled) {
                    setLeaderboardLoading(false);
                }
            }
        }

        loadLeaderboard();

        return () => {
            cancelled = true;
        };
    }, []);

    // Load predictable games
    useEffect(() => {
        let cancelled = false;

        async function loadGames() {
            try {
                const today = getTodayDate();

                const { from } = getLocalDateRange(today);

                const { from: to } =
                    getLocalDateRange(addDays(today, 7));

                const data = await getPredictableGames(from, to);

                if (!cancelled) {
                    setGames(data);
                }
            } catch {
                if (!cancelled) {
                    setGamesError("Failed to load predictable games.");
                }
            } finally {
                if (!cancelled) {
                    setGamesLoading(false);
                }
            }
        }

        loadGames();

        return () => {
            cancelled = true;
        };
    }, []);

    // Select the top three predictors
    const topPredictors = [...leaderboard]
        .sort((a, b) => a.rank - b.rank)
        .slice(0, 3);

    // Select the next two predictable games
    const upcomingGames = [...games]
        .sort((a, b) =>
            new Date(a.game.datetime).getTime() -
            new Date(b.game.datetime).getTime()
        )
        .slice(0, 2);

    // Define trophy colors by rank
    function getRankColor(rank: number) {
        switch (rank) {
            case 1:
                return "text-yellow-400";
            case 2:
                return "text-slate-300";
            case 3:
                return "text-amber-600";
            default:
                return "text-slate-400";
        }
    }

    // Format spread values
    function formatSpread(spread: number) {
        return spread > 0 ? `+${spread}` : `${spread}`;
    }

    return (
        <section className="rounded-2xl border border-slate-800 bg-gray-900 p-5 md:p-6">

            {/* Section header */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div className="flex items-center gap-3">
                    <Trophy
                        size={36}
                        className="shrink-0 text-orange-500"
                    />

                    <div>
                        <h2 className="text-2xl font-bold">
                            Prediction Challenge
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Predict NBA games, compete with other fans,
                            and climb the leaderboard.
                        </p>
                    </div>
                </div>

                {/* Navigation buttons */}
                <div className="flex flex-wrap gap-3">

                    <Link
                        to="/leaderboard"
                        className="rounded-lg border border-slate-600 px-4 py-3 text-sm font-semibold transition-colors hover:border-orange-500 hover:text-orange-400"
                    >
                        View Leaderboard →
                    </Link>

                    <Link
                        to="/games?filter=predictable"
                        className="rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                    >
                        Make a Prediction →
                    </Link>

                </div>
            </div>

            {/* Preview content */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Top predictors */}
                <div className="min-w-0">

                    <h3 className="mb-3 font-bold">
                        Top Predictors
                    </h3>

                    {leaderboardLoading && (
                        <p className="text-sm text-slate-400">
                            Loading leaderboard...
                        </p>
                    )}

                    {!leaderboardLoading && leaderboardError && (
                        <p className="text-sm text-red-400">
                            {leaderboardError}
                        </p>
                    )}

                    {!leaderboardLoading &&
                        !leaderboardError &&
                        topPredictors.length === 0 && (
                            <p className="text-sm text-slate-400">
                                No ranked predictors yet.
                            </p>
                        )}

                    {!leaderboardLoading && !leaderboardError && (
                        <div className="overflow-hidden rounded-xl bg-slate-800/50">

                            {topPredictors.map(player => (
                                <div
                                    key={player.userId}
                                    className="flex items-center gap-3 border-b border-slate-700 px-4 py-3 last:border-b-0"
                                >

                                    <Trophy
                                        size={20}
                                        className={getRankColor(player.rank)}
                                    />

                                    <span className="w-4 shrink-0 font-semibold">
                                        {player.rank}
                                    </span>

                                    <span className="min-w-0 flex-1 truncate font-semibold">
                                        {player.username}
                                    </span>

                                    <span className="shrink-0 text-sm text-slate-400">
                                        {player.wins}W - {player.losses}L
                                    </span>

                                    <div className="w-16 shrink-0 text-right">

                                        <p className="font-bold tabular-nums text-orange-400">
                                            {player.rating.toFixed(1)}
                                        </p>

                                        <p className="text-xs text-gray-400">
                                            Rating
                                        </p>

                                    </div>

                                </div>
                            ))}

                        </div>
                    )}

                </div>

                {/* Available predictions */}
                <div className="min-w-0">

                    <h3 className="mb-3 font-bold">
                        Available Predictions
                    </h3>

                    {gamesLoading && (
                        <p className="text-sm text-slate-400">
                            Loading games...
                        </p>
                    )}

                    {!gamesLoading && gamesError && (
                        <p className="text-sm text-red-400">
                            {gamesError}
                        </p>
                    )}

                    {!gamesLoading &&
                        !gamesError &&
                        upcomingGames.length === 0 && (
                            <p className="text-sm text-slate-400">
                                No predictions available right now.
                            </p>
                        )}

                    {!gamesLoading && !gamesError && (
                        <div className="space-y-2">

                            {upcomingGames.map(({ game, spreadHome }) => (
                                <Link
                                    key={game.id}
                                    to={`/games/${game.id}`}
                                    state={{
                                        from: location.pathname + location.search
                                    }}
                                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-3 transition-colors hover:border-orange-500"
                                >

                                    {/* Game date and time */}
                                    <div className="text-xs text-slate-400">
                                        <p>{formatGameDate(game.datetime)}</p>
                                        <p>{formatGameTime(game.datetime)}</p>
                                    </div>

                                    {/* Away team */}
                                    <div className="flex items-center gap-2">
                                        <img
                                            src={getTeamLogo(game.awayTeamAbbreviation)}
                                            alt={game.awayTeam}
                                            className="h-8 w-8 object-contain"
                                        />

                                        <div>
                                            <p className="text-sm font-bold">
                                                {game.awayTeamAbbreviation}
                                            </p>

                                            <p className="text-xs text-orange-400">
                                                {formatSpread(-spreadHome)}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-xs text-slate-500">
                                        VS
                                    </span>

                                    {/* Home team */}
                                    <div className="flex items-center gap-2">
                                        <img
                                            src={getTeamLogo(game.homeTeamAbbreviation)}
                                            alt={game.homeTeam}
                                            className="h-8 w-8 object-contain"
                                        />

                                        <div>
                                            <p className="text-sm font-bold">
                                                {game.homeTeamAbbreviation}
                                            </p>

                                            <p className="text-xs text-orange-400">
                                                {formatSpread(spreadHome)}
                                            </p>
                                        </div>
                                    </div>

                                </Link>
                            ))}

                        </div>
                    )}

                </div>

            </div>

        </section>
    );
}