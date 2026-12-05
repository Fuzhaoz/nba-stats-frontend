import type { LeaderboardResponse } from "../types/prediction";
import { Trophy } from "lucide-react";

// Define the data required by the podium
interface LeaderboardPodiumProps {
    topThree: LeaderboardResponse[];
}

export default function LeaderboardPodium({
                                              topThree
                                          }: LeaderboardPodiumProps) {

    // Display the second, first and third places in order
    const displayOrder = [2, 1, 3];

    // Define visual styles for each podium position
    const rankStyles: Record<number, string> = {
        1: "text-yellow-400 border-yellow-500/50",
        2: "text-gray-300 border-gray-400/50",
        3: "text-amber-600 border-amber-700/50"
    };

    return (
        <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">
                Top Predictors
            </h2>

            {/* Render podium positions in visual order */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {displayOrder.map((rank) => {

                    // Find the player with the corresponding rank
                    const player = topThree.find(
                        (player) => player.rank === rank
                    );

                    // Handle an unoccupied podium position
                    if (!player) {
                        return (
                            <div
                                key={rank}
                                className="bg-gray-900 rounded-xl p-4
                                    flex flex-col items-center
                                    justify-center text-center gap-3"
                            >
                                {/* Unclaimed rank with trophy icon */}
                                <div className="flex items-center justify-center gap-2 text-gray-500">
                                    <Trophy className="w-5 h-5 sm:w-7 sm:h-7" />

                                    <span className="text-2xl font-bold">
                                        #{rank}
                                    </span>
                                </div>

                                <p className="text-sm text-gray-500">
                                    Unclaimed
                                </p>
                            </div>
                        );
                    }

                    // Render a ranked player card
                    return (
                        <div
                            key={rank}
                            className={`bg-gray-800 rounded-xl border
                                p-3 sm:p-6 flex flex-col items-center
                                text-center gap-3 ${rankStyles[rank]}`}
                        >
                            {/* Rank with trophy icon */}
                            <div className="flex items-center justify-center gap-2">
                                <Trophy className="w-5 h-5 sm:w-7 sm:h-7" />

                                <span className="text-2xl sm:text-3xl font-bold">
                                    #{player.rank}
                                </span>
                            </div>

                            {/* Player avatar */}
                            <div className="w-12 h-12 sm:w-16 sm:h-16
                                rounded-full bg-gray-700 flex
                                items-center justify-center
                                text-xl sm:text-2xl font-bold">
                                {player.username.charAt(0).toUpperCase()}
                            </div>

                            {/* Username */}
                            <p className="text-sm sm:text-lg font-semibold
                                text-white break-all">
                                {player.username}
                            </p>

                            {/* Win rate */}
                            <p className="text-xl sm:text-3xl font-bold">
                                {player.winRate.toFixed(1)}%
                            </p>

                            {/* Win-loss record */}
                            <p className="text-sm text-gray-400">
                                {player.wins}W – {player.losses}L
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}