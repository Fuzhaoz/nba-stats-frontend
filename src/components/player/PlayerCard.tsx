import type { Player } from "../../types/player";

interface PlayerCardProps {
    player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
    return (
        <div className="h-full overflow-hidden rounded-xl
                        border border-gray-800 bg-gray-900
                        sm:rounded-2xl">

            {/* Responsive player image */}
            <div className="flex h-28 items-end justify-center
                            bg-gray-800 sm:h-44">

                {player.imageUrl ? (
                    <img
                        src={player.imageUrl}
                        alt={`${player.firstName} ${player.lastName}`}
                        className="h-full w-full object-contain object-bottom"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full items-center
                                    text-xs text-gray-500 sm:text-base">
                        No Photo
                    </div>
                )}
            </div>

            {/* Player information */}
            <div className="space-y-1 p-3 sm:space-y-2 sm:p-5">

                <p className="text-xs font-semibold
                              text-orange-400 sm:text-sm">
                    #{player.jerseyNumber ?? "—"} · {player.position ?? "N/A"}
                </p>

                <h3 className="break-words text-sm font-bold
                               text-white sm:text-lg">
                    {player.firstName} {player.lastName}
                </h3>

                <p className="text-xs text-gray-400 sm:text-sm">
                    {player.teamName ?? "No Team"}
                </p>

                <p className="text-xs text-gray-400 sm:text-sm">
                    {player.height ?? "—"} · {player.weight ? `${player.weight} lbs` : "—"}
                </p>

            </div>
        </div>
    );
}