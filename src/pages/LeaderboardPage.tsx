import { useEffect, useState } from "react";
import { getLeaderboard } from "../api/predictionApi";
import type { LeaderboardResponse } from "../types/prediction";
import LeaderboardTable from "../components/LeaderboardTable";
import LeaderboardPodium from "../components/LeaderboardPodium";
import { useAuth } from "../hooks/useAuth";
import MyRankingCard from "../components/MyRankingCard";
import { Link } from "react-router-dom";

export default function LeaderboardPage() {

    // Store leaderboard data
    const [leaderboard, setLeaderboard] =
        useState<LeaderboardResponse[]>([]);

    // Track API request state
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    // Get the current authenticated user
    const { user, isAuthenticated } = useAuth();

    // Fetch leaderboard data when the page mounts
    useEffect(() => {
        let cancelled = false;

        async function loadLeaderboard() {
            try {
                setLoading(true);
                setError(null);

                const data = await getLeaderboard();

                if (!cancelled) {
                    setLeaderboard(data);
                }
            } catch (err) {
                console.error("Failed to load leaderboard:", err);

                if (!cancelled) {
                    setError("Failed to load leaderboard");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadLeaderboard();

        // Prevent state updates after cleanup
        return () => {
            cancelled = true;
        };
    }, []);

    // Get the top three ranked users
    const topThree = leaderboard.slice(0, 3);
    const myRanking = leaderboard.find(
        (player) => player.userId === user?.id
    );

    return (
        <div className="space-y-4 md:space-y-6">
            <h1 className="text-xl font-bold text-white md:text-2xl">
                Prediction Challenge
            </h1>

            <p className="text-sm leading-relaxed text-gray-400 md:text-base">
                Predict which NBA teams will cover the spread,
                compete with other fans, and climb the leaderboard.
            </p>

            <ul className="list-disc space-y-1 pl-5 text-sm text-gray-400">
                <li>Make your predictions before tip-off.</li>
                <li>Complete 3 predictions with a win or loss to qualify.</li>
                <li>Free to play — no real money involved.</li>
            </ul>

            {/* Navigate to available prediction games */}
            <Link
                to="/games?filter=predictable"
                className="block w-full rounded-lg bg-orange-500
               px-5 py-3 text-center text-sm font-semibold
               text-white transition-colors hover:bg-orange-600
               md:inline-block md:w-auto"
            >
                Make a Prediction →
            </Link>
            {/* Display loading and error states */}
            {loading && (
                <p className="text-gray-400">Loading leaderboard...</p>
            )}

            {error && (
                <p className="text-red-400">{error}</p>
            )}

            {/* Display leaderboard sections */}
            {!loading && !error && (
                <>
                    {/* Display personal ranking for authenticated users */}
                    {isAuthenticated && (
                        <MyRankingCard
                            key={user?.id}
                            ranking={myRanking}
                        />
                    )}

                    <LeaderboardPodium topThree={topThree} />
                    {/* Pass the current user's ID to the table */}
                    <LeaderboardTable
                        leaderboard={leaderboard}
                        currentUserId={user?.id}
                    />
                </>
            )}
        </div>
    );
}

