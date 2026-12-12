import { useState } from "react";
import { Link } from "react-router-dom";
import type { PlayerInjury } from "../types/playerInjury";
import InjuryStatusBadge from "./InjuryStatusBadge";

interface InjuryReportProps {
    homeTeamName: string;
    visitorTeamName: string;
    homeInjuries: PlayerInjury[];
    visitorInjuries: PlayerInjury[];
}

interface TeamInjuryListProps {
    teamName: string;
    injuries: PlayerInjury[];
}

// Display the injury list for a single team
function TeamInjuryList({
    teamName,
    injuries
}: TeamInjuryListProps) {

    const [expanded, setExpanded] = useState(false);

    const mobileLimit = 3;

    return (
        <div className="min-w-0">

            {/* Team name and injury count */}
            <div className="mb-2 flex items-center justify-between gap-2 md:mb-4">

                <h3 className="text-sm font-semibold text-white md:text-base">
                    {teamName}
                </h3>

                <span className="shrink-0 text-xs text-slate-400">
                    {injuries.length} players
                </span>

            </div>

            {injuries.length === 0 ? (
                <p className="py-2 text-sm text-slate-400 md:py-4">
                    No reported injuries
                </p>
            ) : (
                <>
                    <div className="divide-y divide-slate-700/50">

                        {injuries.map((player, index) => (
                            <Link
                                key={player.playerId}
                                to={`/players/${player.playerId}`}
                                className={`items-center gap-2 py-2
                                    transition-colors
                                    hover:bg-slate-800/50
                                    md:gap-3 md:py-3 ${!expanded && index >= mobileLimit
                                        ? "hidden md:flex"
                                        : "flex"
                                    }`}
                            >

                                {/* Player photo */}
                                <div className="flex h-8 w-8 shrink-0
                                    items-center justify-center
                                    overflow-hidden rounded-full
                                    bg-slate-800 md:h-12 md:w-12">

                                    {player.nbaPlayerId ? (
                                        <img
                                            src={`https://cdn.nba.com/headshots/nba/latest/260x190/${player.nbaPlayerId}.png`}
                                            alt={`${player.firstName} ${player.lastName}`}
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-xs text-slate-400 md:text-sm">
                                            {player.firstName.charAt(0)}
                                            {player.lastName.charAt(0)}
                                        </span>
                                    )}

                                </div>

                                {/* Player name and jersey number */}
                                <div className="min-w-0 flex-1">

                                    <p className="break-words text-xs font-semibold text-white sm:text-sm">

                                        {player.firstName} {player.lastName}

                                        <span className="ml-1.5 whitespace-nowrap text-[10px] font-normal text-slate-400 md:hidden">
                                            #{player.jerseyNumber ?? "-"}
                                        </span>

                                    </p>

                                    <p className="mt-1 hidden text-xs text-slate-400 md:block">
                                        #{player.jerseyNumber ?? "-"}
                                    </p>

                                </div>

                                {/* Injury status */}
                                <div className="shrink-0">
                                    <InjuryStatusBadge status={player.status} />
                                </div>

                            </Link>
                        ))}

                    </div>

                    {/* Expand or collapse the mobile injury list */}
                    {injuries.length > mobileLimit && (
                        <button
                            type="button"
                            aria-expanded={expanded}
                            onClick={() => setExpanded(prev => !prev)}
                            className="mt-2 w-full rounded-lg
                                border border-slate-700/50
                                py-2.5 text-xs font-medium
                                text-orange-400 transition-colors
                                hover:bg-slate-800/50 md:hidden"
                        >
                            {expanded
                                ? "Show less ↑"
                                : `Show all ${injuries.length} players ↓`}
                        </button>
                    )}

                </>
            )}

        </div>
    );
}

// Display injury reports for both teams in a game
export default function InjuryReport({
    homeTeamName,
    visitorTeamName,
    homeInjuries,
    visitorInjuries
}: InjuryReportProps) {

    return (
        <section className="min-w-0 rounded-xl
            border border-slate-700/50
            bg-slate-900/50 p-3 md:p-6">

            <h2 className="mb-3 text-base font-bold text-white md:mb-6 md:text-lg">
                Injury Report
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">

                <TeamInjuryList
                    key={`away-${visitorTeamName}`}
                    teamName={visitorTeamName}
                    injuries={visitorInjuries}
                />

                <TeamInjuryList
                    key={`home-${homeTeamName}`}
                    teamName={homeTeamName}
                    injuries={homeInjuries}
                />

            </div>

        </section>
    );
}