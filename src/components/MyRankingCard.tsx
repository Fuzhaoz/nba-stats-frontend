import type { LeaderboardResponse } from "../types/prediction";
import UnrankedProgress from "./UnrankedProgress";
// Define the props required by the ranking card
interface MyRankingCardProps {
    ranking: LeaderboardResponse | undefined;
}

export default function MyRankingCard({
                                          ranking
                                      }: MyRankingCardProps) {

    // Display a message if the user has no ranking
    if (!ranking) {
        return <UnrankedProgress />;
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

                {/* Ranking rating */}
                <div>
                    <p className="text-sm text-gray-400">
                        Rating
                    </p>

                    <p className="text-2xl font-bold text-white sm:text-3xl">
                        {ranking.rating.toFixed(1)}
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