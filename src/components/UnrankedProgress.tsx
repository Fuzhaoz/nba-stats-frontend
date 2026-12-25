import { useEffect, useState } from "react";
import { getMyPredictionStats } from "../api/predictionApi";
import type { PredictionStatsResponse } from "../types/prediction";

const MIN_PREDICTIONS = 3;

export default function UnrankedProgress() {

    const [stats, setStats] =
        useState<PredictionStatsResponse | null>(null);

    const [error, setError] = useState(false);

    // Retrieve the current user's prediction statistics
    useEffect(() => {

        let cancelled = false;

        async function loadStats() {

            try {
                const data = await getMyPredictionStats();

                if (!cancelled) {
                    setStats(data);
                }
            } catch {
                if (!cancelled) {
                    setError(true);
                }
            }
        }

        void loadStats();

        return () => {
            cancelled = true;
        };

    }, []);

    // Count predictions with a win or loss
    const completed = stats
        ? stats.wins + stats.losses
        : 0;

    const remaining = Math.max(
        MIN_PREDICTIONS - completed,
        0
    );

    const progress = Math.min(
        completed / MIN_PREDICTIONS * 100,
        100
    );

    return (
        <section className="rounded-xl bg-gray-800 p-4 sm:p-6">

            <div className="mb-4 flex items-center justify-between">

                <h2 className="text-lg font-bold text-white">
                    Your Ranking
                </h2>

                <span className="rounded-full bg-orange-500/10
                    px-3 py-1 text-xs font-medium text-orange-400">
                    Unranked
                </span>

            </div>

            {error ? (
                <p className="text-sm text-gray-400">
                    Complete at least 3 predictions with a win or loss
                    to qualify.
                </p>
            ) : !stats ? (
                <p className="text-sm text-gray-400">
                    Loading prediction progress...
                </p>
            ) : (
                <>
                    <div className="mb-2 flex items-center justify-between">

                        <span className="text-sm text-gray-400">
                            Completed Picks
                        </span>

                        <span className="font-semibold text-white">
                            {completed} / {MIN_PREDICTIONS}
                        </span>

                    </div>

                    {/* Qualification progress bar */}
                    <div className="h-2 overflow-hidden
                        rounded-full bg-gray-700">

                        <div
                            className="h-full rounded-full bg-orange-500"
                            style={{ width: `${progress}%` }}
                        />

                    </div>

                    <p className="mt-3 text-sm text-gray-400">
                        {remaining > 0
                            ? `Complete ${remaining} more ${remaining === 1 ? "pick" : "picks"} to unlock your ranking.`
                            : "Your ranking will appear after the leaderboard refreshes."}
                    </p>
                </>
            )}

        </section>
    );
}