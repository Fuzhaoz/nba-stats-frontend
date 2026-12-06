
import { useState, useEffect } from "react";
import { getLeaders } from "../../api/leaderApi";
import type { PlayerLeader, StatType } from "../../types/leader";
import LeaderRow from "./LeaderRow";
// Define available statistics tabs
const STAT_TABS: { label: string; value: StatType }[] = [
    { label: "PPG", value: "pts" },
    { label: "RPG", value: "reb" },
    { label: "APG", value: "ast" },
    { label: "SPG", value: "stl" },
    { label: "BPG", value: "blk" }
];

export default function SeasonLeaders() {

    // Store the selected statistics category
    const [statType, setStatType] = useState<StatType>("pts");

    // Store player leaderboard data
    const [leaders, setLeaders] = useState<PlayerLeader[]>([]);

    // Manage loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    // Load leaders when the selected category changes
    useEffect(() => {

        let cancelled = false;

        async function loadLeaders() {

            setLoading(true);
            setError(null);

            try {
                const data = await getLeaders(statType);

                if (!cancelled) {
                    setLeaders(data);
                }

            } catch (err) {
                if (!cancelled) {
                    setError("Failed to load season leaders.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadLeaders();

        // Ignore outdated API responses
        return () => {
            cancelled = true;
        };

    }, [statType]);
    return (
        <section>
            <h2 className="text-2xl font-bold">
                Season Leaders
            </h2>
            {/* Statistics category tabs */}
            <div className="mt-4 flex flex-wrap gap-2">
                {STAT_TABS.map(tab => (
                    <button
                        key={tab.value}
                        type="button"
                        onClick={() => setStatType(tab.value)}
                        className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${statType === tab.value
                                ? "bg-orange-500 text-white"
                                : "bg-slate-800 text-slate-400 hover:text-white"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Render leaderboard based on request status */}
            <div className="mt-4">

                    {/* Loading state */}
                    {loading && (
                        <p className="text-sm text-slate-400">
                            Loading leaders...
                        </p>
                    )}

                    {/* Error state */}
                    {!loading && error && (
                        <p className="text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    {/* Empty state */}
                    {!loading && !error && leaders.length === 0 && (
                        <p className="text-sm text-slate-400">
                            No leaders available.
                        </p>
                    )}

                    {/* Display player leaderboard */}
                    {!loading && !error && leaders.map(leader => (
                        <LeaderRow
                            key={leader.playerId}
                            leader={leader}
                        />
                    ))}

                </div>
            
        </section>
    );
}