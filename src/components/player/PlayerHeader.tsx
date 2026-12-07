
import { Link, useLocation } from "react-router-dom";
import type { Player } from "../../types/player";
import {
    getTeamLogo,
    getTeamColor
} from "../../utils/teamUtils";
import { FavoriteButton } from "../FavoriteButton";
interface PlayerHeaderProps {
    player: Player;
}

export default function PlayerHeader({
                                         player
                                     }: PlayerHeaderProps) {

    const location = useLocation();

    const fullName =
        `${player.firstName} ${player.lastName}`;

    const teamColor = getTeamColor(
        player.teamAbbreviation
    );

    const teamLogo = player.teamAbbreviation
        ? getTeamLogo(player.teamAbbreviation)
        : "";

    // Use a higher-resolution player headshot.
    const headshotUrl = player.imageUrl?.replace(
        "/260x190/",
        "/1040x760/"
    );

    const profileItems = [
        {
            label: "Height",
            value: player.height ?? "—"
        },
        {
            label: "Country",
            value: player.country ?? "—"
        },
        {
            label: "Weight",
            value: player.weight
                ? `${player.weight} lbs`
                : "—"
        },
        {
            label: "Draft",
            value: player.draftYear &&
            player.draftRound != null &&
            player.draftNumber != null
                ? `${player.draftYear} R${player.draftRound} Pick ${player.draftNumber}`
                : "—"
        },
        {
            label: "Position",
            value: player.position ?? "—"
        },
        {
            label: "College",
            value: player.college ?? "—"
        }
    ];

    return (
        <div
            className="overflow-hidden rounded-2xl"
            style={{ backgroundColor: teamColor }}
        >

            {/* Player hero section */}
            <div className="relative isolate overflow-hidden">

                {/* Favorite player button */}
                <div className="absolute right-3 top-3 z-20
                rounded-full bg-slate-950/70">
                    <FavoriteButton
                        type="player"
                        id={player.playerId}
                    />
                </div>

                {/* Background team watermark */}
                {teamLogo && (
                    <img
                        src={teamLogo}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.15] md:h-[500px] md:w-[500px]"
                    />
                )}

                <div className="relative z-10 flex min-h-56 items-end justify-between md:min-h-80">

                    {/* Player name and team information */}
                    <div className="min-w-0 flex-1 space-y-3 p-5 md:p-8">

                        <div className="flex flex-wrap items-center gap-2 text-sm text-white/90 md:text-lg">

                            {player.teamId != null ? (
                                <Link
                                    to={`/teams/${player.teamId}`}
                                    state={{
                                        from: location.pathname + location.search
                                    }}
                                    className="hover:underline"
                                >
                                    {player.teamName ?? "Team"}
                                </Link>
                            ) : (
                                <span>{player.teamName ?? "No Team"}</span>
                            )}

                            <span>|</span>

                            <span>
                                #{player.jerseyNumber ?? "—"}
                            </span>

                            <span>|</span>

                            <span>
                                {player.position ?? "N/A"}
                            </span>

                        </div>

                        <h1 className="break-words text-3xl font-black uppercase leading-none text-white md:text-6xl">
                            {fullName}
                        </h1>

                    </div>

                    {/* Transparent player headshot */}
                    <div className="flex w-[45%] shrink-0 items-end justify-center">

                        {headshotUrl ? (
                            <img
                                src={headshotUrl}
                                alt={fullName}
                                className="block h-auto w-full max-w-[480px] border-0 bg-transparent object-contain object-bottom"
                                onError={event => {
                                    if (
                                        player.imageUrl &&
                                        event.currentTarget.src !== player.imageUrl
                                    ) {
                                        event.currentTarget.src =
                                            player.imageUrl;
                                    }
                                }}
                            />
                        ) : (
                            <div className="flex h-48 items-center text-white/50">
                                No Photo
                            </div>
                        )}

                    </div>

                </div>

            </div>

            {/* Player profile information */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/20 p-5 md:grid-cols-3 md:p-8">

                {profileItems.map(item => (
                    <div
                        key={item.label}
                        className="flex flex-wrap items-center gap-x-3 gap-y-1"
                    >
                        <span className="text-sm text-white/60 md:text-base">
                            {item.label}
                        </span>

                        <span className="text-sm font-semibold text-white md:text-base">
                            {item.value}
                        </span>
                    </div>
                ))}

            </div>

        </div>
    );
}
