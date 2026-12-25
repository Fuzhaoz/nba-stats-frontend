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
        <section className="space-y-3 sm:space-y-4">

            <h2 className="text-lg font-bold text-white sm:text-xl">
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
                                className="flex min-w-0 flex-col items-center
                                    justify-center gap-2 rounded-xl
                                    bg-gray-900 p-3 text-center
                                    sm:gap-3 sm:p-4"
                            >
                                <div className="flex items-center
                                    justify-center gap-1.5 text-gray-500">

                                    <Trophy className="h-4 w-4 sm:h-7 sm:w-7" />

                                    <span className="text-xl font-bold sm:text-2xl">
                                        #{rank}
                                    </span>

                                </div>

                                <p className="text-xs text-gray-500 sm:text-sm">
                                    Unclaimed
                                </p>
                            </div>
                        );
                    }

                    // Render a ranked player card
                    return (
                        <div
                            key={rank}
                            className={`flex min-w-0 flex-col items-center
                                gap-1.5 rounded-xl border bg-gray-800
                                px-2 py-3 text-center
                                sm:gap-3 sm:p-6 ${rankStyles[rank]}`}
                        >

                            {/* Rank with trophy icon */}
                            <div className="flex items-center
                                justify-center gap-1.5 sm:gap-2">

                                <Trophy className="h-4 w-4 sm:h-7 sm:w-7" />

                                <span className="text-xl font-bold sm:text-3xl">
                                    #{player.rank}
                                </span>

                            </div>

                            {/* Player avatar */}
                            <div className="flex h-9 w-9 items-center
                                justify-center rounded-full bg-gray-700
                                text-base font-bold
                                sm:h-16 sm:w-16 sm:text-2xl">

                                {player.username.charAt(0).toUpperCase()}

                            </div>

                            {/* Username */}
                            <p
                                title={player.username}
                                className="w-full truncate text-xs
                                    font-semibold text-white sm:text-lg"
                            >
                                {player.username}
                            </p>

                            {/* Ranking rating */}
                            <div>
                                <p className="text-xs text-gray-400">
                                    Rating
                                </p>

                                <p className="text-lg font-bold tabular-nums sm:text-3xl">
                                    {player.rating.toFixed(1)}
                                </p>
                            </div>

                            {/* Win-loss record */}
                            <p className="whitespace-nowrap text-xs
                                text-gray-400 sm:text-sm">

                                {player.wins}W – {player.losses}L

                            </p>

                        </div>
                    );
                })}
            </div>
        </section>
    );
}