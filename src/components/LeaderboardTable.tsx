import type { LeaderboardResponse } from "../types/prediction";
import RatingInfo from "./RatingInfo";
// Define the data required by the leaderboard table
interface LeaderboardTableProps {
    leaderboard: LeaderboardResponse[];

    // ID of the currently authenticated user
    currentUserId?: number;
}


export default function LeaderboardTable({
    leaderboard,
    currentUserId
}: LeaderboardTableProps) {

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white sm:text-xl">
                    Overall Rankings
                </h2>

                <RatingInfo />
            </div>

            {/* Leaderboard table container */}
            <div className="bg-gray-900 rounded-xl overflow-x-auto">
                <table className="w-full text-xs sm:text-sm">
                    <thead className="text-gray-400 border-b border-gray-800">
                        <tr>
                            <th className="px-2 sm:px-4 py-4 text-left">
                                Rank
                            </th>
                            <th className="px-2 sm:px-4 py-4 text-left">
                                Player
                            </th>
                        
                            <th className="px-2 sm:px-4 py-4 text-center whitespace-nowrap">
                                W–L
                            </th>
                            <th className="px-2 sm:px-4 py-4 text-right whitespace-nowrap">
                                Rating
                                <span className="block text-xs font-normal text-gray-500">
                                    Win Rate
                                </span>
                            </th>
                        </tr>
                    </thead>
                    {/* Render each leaderboard entry */}
                    <tbody className="divide-y divide-gray-800">
                        {leaderboard.map((player) => {

                            // Check if this player is the current user
                            const isCurrentUser = player.userId === currentUserId;

                            return (
                                <tr
                                    key={player.userId}
                                    className={`transition-colors ${isCurrentUser
                                            ? "bg-orange-500/10"
                                            : "hover:bg-gray-800"
                                        }`}
                                >
                                    <td className="px-2 sm:px-4 py-4 font-semibold">
                                        #{player.rank}
                                    </td>

                                    <td className="px-2 sm:px-4 py-3 font-medium text-white">
                                        {player.username}

                                        {/* Identify the current user */}
                                        {isCurrentUser && (
                                            <span className="ml-2 text-xs font-semibold text-orange-400">
                                                (You)
                                            </span>
                                        )}
                                    </td>

                                
                                    <td className="px-2 sm:px-4 py-4 text-center whitespace-nowrap">
                                        <span className="text-green-400">
                                            {player.wins}
                                        </span>
                                        {" – "}
                                        <span className="text-red-400">
                                            {player.losses}
                                        </span>
                                    </td>

                                    <td className="px-2 sm:px-4 py-3 text-right whitespace-nowrap">

                                        <p className="font-bold text-orange-400 tabular-nums">
                                            {player.rating.toFixed(1)}
                                        </p>

                                        <p className="text-xs text-gray-400 tabular-nums">
                                            {player.winRate.toFixed(1)}%
                                        </p>

                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}