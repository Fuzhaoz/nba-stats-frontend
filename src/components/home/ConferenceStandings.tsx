import { useState, useEffect } from "react";
import { getStandings, type TeamRecord } from "../../api/standingsApi";
import { getNBASeason, getTodayDate } from "../../utils/dateUtils";
import { getTeamLogo } from "../../utils/teamUtils";
import { Link, useLocation } from "react-router-dom";

export default function ConferenceStandings() {

    const location = useLocation();

    // Store all team standings
    const [standings, setStandings] = useState<TeamRecord[]>([]);

    // Store the selected conference
    const [conference, setConference] = useState<"East" | "West">("East");

    // Manage request status
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Determine the current NBA season
    const season = getNBASeason(getTodayDate());

    // Load standings for the current NBA season
    useEffect(() => {
        let cancelled = false;

        async function loadStandings() {
            setLoading(true);
            setError(null);

            try {
                const data = await getStandings(season);

                if (!cancelled) {
                    setStandings(data);
                }
            } catch {
                if (!cancelled) {
                    setError("Failed to load standings.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadStandings();

        // Ignore outdated API responses
        return () => {
            cancelled = true;
        };
    }, [season]);
    // Select the top six teams in the selected conference
    const topTeams = standings
        .filter(team => team.conference === conference)
        .sort((a, b) => a.conferenceRank - b.conferenceRank)
        .slice(0, 6);
    return (
        <section>
            {/* Section title and navigation */}
            <div className="flex items-center justify-between gap-2">
                <h2 className="text-2xl font-bold">
                    Conference Standings
                </h2>

                <Link
                    to="/standings"
                    className="shrink-0 text-sm text-slate-400 transition-colors hover:text-orange-400"
                >
                    View All →
                </Link>
            </div>
            {/* Conference selection tabs */}
            <div className="mt-4 flex gap-2">
                {(["East", "West"] as const).map(item => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => setConference(item)}
                        className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${conference === item
                                ? "bg-orange-500 text-white"
                                : "bg-slate-800 text-slate-400 hover:text-white"
                            }`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {/* Display the top six teams */}
            {/* Display standings based on request status */}
            <div className="mt-4">

                {/* Loading state */}
                {loading && (
                    <p className="py-4 text-sm text-slate-400">
                        Loading standings...
                    </p>
                )}

                {/* Error state */}
                {!loading && error && (
                    <p className="py-4 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {/* Empty state */}
                {!loading && !error && topTeams.length === 0 && (
                    <p className="py-4 text-sm text-slate-400">
                        No standings available.
                    </p>
                )}

                {/* Success state */}
                {!loading && !error && topTeams.map(team => (
                    <Link
                        key={team.teamId}
                        to={`/teams/${team.teamId}`}
                        state={{ from: location.pathname + location.search }}
                        className="flex items-center gap-3 rounded-lg border-b border-slate-800 px-2 py-3 transition-colors hover:bg-slate-800 hover:text-orange-400"
                    >
                        {/* Conference rank */}
                        <span className="w-5 shrink-0 text-slate-400">
                            {team.conferenceRank}
                        </span>

                        {/* Team logo */}
                        <img
                            src={getTeamLogo(team.abbreviation)}
                            alt={team.teamName}
                            className="h-9 w-9 shrink-0 object-contain"
                        />

                        {/* Team name and record */}
                        <div className="min-w-0 flex-1">
                            <p className="truncate font-semibold">
                                {team.teamName}
                            </p>

                            <p className="text-xs text-slate-400">
                                {team.wins}-{team.losses}
                            </p>
                        </div>

                        {/* Winning percentage */}
                        <span className="font-bold">
                            {team.winPercentage.toFixed(3)}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}