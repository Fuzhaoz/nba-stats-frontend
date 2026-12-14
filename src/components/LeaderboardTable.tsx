import type { LeaderboardResponse } from "../types/prediction";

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
            <h2 className="text-xl font-bold text-white">
                Overall Rankings
            </h2>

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
                            <th className="px-2 sm:px-4 py-4 text-center">
                                Picks
                            </th>
                            <th className="px-2 sm:px-4 py-4 text-center whitespace-nowrap">
                                W–L
                            </th>
                            <th className="px-2 sm:px-4 py-4 text-right whitespace-nowrap">
                                Win Rate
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
                                className={`transition-colors ${
                                    isCurrentUser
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

                                <td className="px-2 sm:px-4 py-4 text-center">
                                {player.totalPredictions}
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

                                <td className="px-2 sm:px-4 py-4 text-right font-semibold text-orange-400">
                                {player.winRate.toFixed(1)}%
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