import type { PlayerInjury } from "../../types/playerInjury";
import InjuryStatusBadge from "../InjuryStatusBadge";

interface PlayerInjuryCardProps {
    injury: PlayerInjury;
}

// Display detailed injury information for a player
export default function PlayerInjuryCard({
    injury
}: PlayerInjuryCardProps) {

    return (
        <section className="rounded-xl border border-slate-700/50
            bg-slate-900/50 p-5 md:p-6">

            <div className="flex items-center justify-between mb-4">

                <h2 className="text-lg font-bold text-white">
                    Injury Status
                </h2>

                <InjuryStatusBadge status={injury.status} />

            </div>

            <div className="space-y-4">

                {/* Injury description */}
                <div>
                    <p className="text-xs text-slate-400 mb-1">
                        Description
                    </p>

                    <p className="text-sm text-slate-200 leading-relaxed">
                        {injury.description || "No details available."}
                    </p>
                </div>

                {/* Estimated return date */}
                <div className="rounded-lg bg-slate-800/50 p-3">

                    <p className="text-xs text-slate-400 mb-1">
                        Estimated Return
                    </p>

                    <p className="text-sm font-semibold text-white">
                        {injury.returnDate ?? "Not available"}
                    </p>

                </div>

                {/* Last synchronization time */}
                <p className="text-xs text-slate-500">
                    Last updated:{" "}
                    {new Date(injury.updatedAt).toLocaleString()}
                </p>

            </div>

        </section>
    );
}