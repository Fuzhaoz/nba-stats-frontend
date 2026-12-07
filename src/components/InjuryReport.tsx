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

    return (
        <div className="min-w-0">

            <div className="mb-4">
                <h3 className="text-base font-semibold text-white">
                    {teamName}
                </h3>

            
            </div>

            {injuries.length === 0 ? (
                <p className="text-sm text-slate-400 py-4">
                    No reported injuries
                </p>
            ) : (
                <div className="divide-y divide-slate-700/50">

                    {injuries.map((player) => (
                        <Link
                            key={player.playerId}
                            to={`/players/${player.playerId}`}
                            className="flex items-center gap-3 py-3
                                hover:bg-slate-800/50 transition-colors"
                        >
                            <div className="w-12 h-12 shrink-0 rounded-full
                                bg-slate-800 overflow-hidden flex
                                items-center justify-center">

                                {player.nbaPlayerId ? (
                                    <img
                                        src={`https://cdn.nba.com/headshots/nba/latest/260x190/${player.nbaPlayerId}.png`}
                                        alt={`${player.firstName} ${player.lastName}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-sm text-slate-400">
                                        {player.firstName.charAt(0)}
                                        {player.lastName.charAt(0)}
                                    </span>
                                )}

                            </div>

                            <div className="flex-1 min-w-0">

                                <p className="text-sm font-semibold text-white">
                                    {player.firstName} {player.lastName}
                                </p>

                                <p className="text-xs text-slate-400 mt-1">
                                    #{player.jerseyNumber ?? "-"}
                                </p>

                            </div>

                            <InjuryStatusBadge status={player.status} />

                        </Link>
                    ))}

                </div>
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
        <section className="rounded-xl border border-slate-700/50
            bg-slate-900/50 p-5 md:p-6">

            <h2 className="text-lg font-bold text-white mb-6">
                Injury Report
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <TeamInjuryList
                    teamName={visitorTeamName}
                    injuries={visitorInjuries}
                />

                <TeamInjuryList
                    teamName={homeTeamName}
                    injuries={homeInjuries}
                />

            </div>

        

        </section>
    );
}