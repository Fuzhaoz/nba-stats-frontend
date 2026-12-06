import type { PlayerLeader } from "../../types/leader";
import { Link, useLocation } from "react-router-dom";
interface LeaderRowProps {
    leader: PlayerLeader;
}

export default function LeaderRow({
    leader
}: LeaderRowProps) {

    // Track the current page for back navigation
    const location = useLocation();

    // Display a single player's ranking and statistics
    return (
        <Link
            to={`/players/${leader.playerId}`}
            state={{
                from: location.pathname + location.search
            }}
            className="flex items-center gap-3 rounded-lg border-b border-slate-800 px-2 py-3 transition-colors hover:bg-slate-800 hover:text-orange-400"
        >
            {/* Player ranking */}
            <span className="w-6 text-sm font-semibold text-slate-400">
                {leader.rank}
            </span>
            {/* Player headshot */}
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-800">
                {leader.imageUrl ? (
                    <img
                        src={leader.imageUrl}
                        alt={leader.fullName}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                        ?
                    </div>
                )}
            </div>
            {/* Player information */}
            <div className="min-w-0 flex-1">
                <p className="font-semibold">
                    {leader.fullName}
                </p>
                {/* Display the team abbreviation when available */}
                {leader.teamAbbreviation && (
                    <p className="text-xs text-slate-400">
                        {leader.teamAbbreviation}
                    </p>
                )}
                
            </div>

            {/* Statistics value */}
            <span className="text-xl font-bold">
                {leader.value.toFixed(1)}
            </span>

        </Link>
    );
}