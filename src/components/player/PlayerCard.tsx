import type { Player } from "../../types/player";

interface PlayerCardProps {
    player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
            <div className="flex h-44 items-end justify-center bg-gray-800">
                {player.imageUrl ? (
                    <img
                        src={player.imageUrl}
                        alt={`${player.firstName} ${player.lastName}`}
                        className="h-full w-full object-contain object-bottom"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full items-center text-gray-500">
                        No Photo
                    </div>
                )}
            </div>

            <div className="space-y-2 p-5">
                <p className="text-sm font-semibold text-orange-400">
                    #{player.jerseyNumber ?? "—"} · {player.position ?? "N/A"}
                </p>

                <h3 className="text-lg font-bold text-white">
                    {player.firstName} {player.lastName}
                </h3>

                <p className="text-sm text-gray-400">
                    {player.teamName ?? "No Team"}
                </p>

                <p className="text-sm text-gray-400">
                    {player.height ?? "—"} · {player.weight ? `${player.weight} lbs` : "—"}
                </p>
            </div>
        </div>
    );
}