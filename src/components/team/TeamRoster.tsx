import { useEffect, useState } from "react";
import { getTeamRoster } from "../../api/playerApi";
import type { Player } from "../../api/playerApi";
import { Link, useLocation } from "react-router-dom";

interface TeamRosterProps {
    teamId: number;
}

export default function TeamRoster({ teamId }: TeamRosterProps) {

    const location = useLocation();
    const [players, setPlayers] = useState<Player[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        // Load active players for the selected team.
        async function loadRoster() {
            try {
                setLoading(true);
                setError(null);

                const data = await getTeamRoster(teamId);

                if (!cancelled) {
                    setPlayers(data);
                }
            } catch (err) {
                console.error("Failed to load roster:", err);

                if (!cancelled) {
                    setError("Failed to load team roster");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadRoster();

        return () => {
            cancelled = true;
        };
    }, [teamId]);

    if (loading) {
        return <p className="text-gray-400">Loading roster...</p>;
    }

    if (error) {
        return <p className="text-red-400">{error}</p>;
    }

    return (
        <section className="min-w-0 space-y-3 md:space-y-6">

            {/* Section Header */}
            <div>
                <h2 className="text-lg font-bold text-white md:text-2xl">
                    Team Roster
                </h2>

                <p className="mt-1 text-xs text-gray-400 md:text-sm">
                    {players.length} Players
                </p>
            </div>

            {players.length === 0 ? (
                <p className="text-gray-400">
                    No active players found.
                </p>
            ) : (
                <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-3">

                    {players.map((player) => (
                        <Link
                            key={player.playerId}
                            to={`/players/${player.playerId}`}
                            state={{
                                from: location.pathname + location.search
                            }}
                            className="block min-w-0 overflow-hidden rounded-xl border border-gray-800 bg-gray-900 transition hover:border-orange-500 md:rounded-2xl"
                        >

                            {/* Player Photo */}
                            <div className="flex h-28 items-end justify-center bg-gray-800 md:h-44">

                                {player.imageUrl ? (
                                    <img
                                        src={player.imageUrl}
                                        alt={`${player.firstName} ${player.lastName}`}
                                        className="h-full w-full object-contain object-bottom"
                                    />
                                ) : (
                                    <div className="flex h-full items-center text-xs text-gray-500 md:text-base">
                                        No Photo
                                    </div>
                                )}

                            </div>

                            {/* Player Information */}
                            <div className="space-y-1 p-3 md:space-y-2 md:p-5">

                                <p className="text-xs font-semibold text-orange-400 md:text-sm">
                                    #{player.jerseyNumber ?? "—"} · {player.position ?? "N/A"}
                                </p>

                                <h3 className="min-h-10 break-words text-sm font-bold text-white md:min-h-0 md:text-lg">
                                    {player.firstName} {player.lastName}
                                </h3>

                                <p className="text-xs text-gray-400 md:text-sm">
                                    {player.height ?? "—"} · {player.weight ? `${player.weight} lbs` : "—"}
                                </p>

                                <p className="text-xs text-gray-500">
                                    {player.country ?? "Unknown country"}
                                </p>

                            </div>

                        </Link>
                    ))}

                </div>
            )}

        </section>
    );
}