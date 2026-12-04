import type { LeaderboardResponse } from "../types/prediction";

// Define the props required by the ranking card
interface MyRankingCardProps {
    ranking: LeaderboardResponse | undefined;
}

export default function MyRankingCard({
                                          ranking
                                      }: MyRankingCardProps) {

    // Display a message if the user has no ranking
    if (!ranking) {
        return (
            <section className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-lg font-bold text-white">
                    Your Ranking
                </h2>

                <p className="mt-3 text-gray-400">
                    Not Ranked Yet
                </p>

                <p className="mt-1 text-sm text-gray-500">
                    Complete a prediction with a win or loss
                    to join the leaderboard.
                </p>
            </section>
        );
    }

    // Display ranking details
    // Display the user's ranking statistics
    return (
        <section className="bg-gray-800 rounded-xl p-4 sm:p-6">
            <h2 className="text-lg font-bold text-white mb-4">
                Your Ranking
            </h2>

            <div className="grid grid-cols-3 gap-3 text-center">

                {/* Current rank */}
                <div>
                    <p className="text-sm text-gray-400">Rank</p>
                    <p className="text-2xl sm:text-3xl font-bold text-orange-500">
                        #{ranking.rank}
                    </p>
                </div>

                {/* Win rate */}
                <div>
                    <p className="text-sm text-gray-400">Win Rate</p>
                    <p className="text-2xl sm:text-3xl font-bold text-white">
                        {ranking.winRate.toFixed(1)}%
                    </p>
                </div>

                {/* Win-loss record */}
                <div>
                    <p className="text-sm text-gray-400">Record</p>
                    <p className="text-2xl sm:text-3xl font-bold">
                    <span className="text-green-400">
                        {ranking.wins}
                    </span>
                        <span className="text-gray-400"> - </span>
                        <span className="text-red-400">
                        {ranking.losses}
                    </span>
                    </p>
                </div>

            </div>
        </section>
    );
}