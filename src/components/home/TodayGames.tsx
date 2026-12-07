import { useState, useEffect } from "react";
import type { Game } from "../../types/game";
import { getTodayGames } from "../../api/gameApi";
import CompactGameCard from "./CompactGameCard";
import { Link } from "react-router-dom";
import { getStandings } from "../../api/standingsApi";
import type { TeamRecord } from "../../api/standingsApi";
import { getTodayDate, getNBASeason } from "../../utils/dateUtils";
import { useFavorites } from "../../hooks/useFavorites";
import { sortFavoriteGames } from "../../utils/favoriteUtils";

export default function TodayGames() {

    // Store today's games
    const [games, setGames] = useState<Game[]>([]);

    // Track the loading state
    const [loading, setLoading] = useState(true);

    // Store any request error
    const [error, setError] = useState<string | null>(null);
    const [standings, setStandings] = useState<TeamRecord[]>([]);

    // Determine the current NBA season
    const season = getNBASeason(getTodayDate());

    const { isFavoriteTeam } = useFavorites();
    useEffect(() => {

        let cancelled = false;
        let inFlight = false;

        // Fetch and refresh today's games
        async function loadGames() {

            // Prevent overlapping requests
            if (inFlight || cancelled) return;

            inFlight = true;

            try {
                const data = await getTodayGames();

                if (!cancelled) {
                    setGames(data);
                    setError(null);
                }

            } catch (err) {
                if (!cancelled) {
                    setError("Failed to load today's games.");
                }
            } finally {
                inFlight = false;

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        // Initial request
        loadGames();

        // Refresh games every 30 seconds
        const interval = setInterval(loadGames, 30000);

        // Clean up when the component unmounts
        return () => {
            cancelled = true;
            clearInterval(interval);
        };

    }, []);

    // Load standings for the current season
    useEffect(() => {

        let cancelled = false;

        async function loadStandings() {
            try {
                const data = await getStandings(season);

                if (!cancelled) {
                    setStandings(data);
                }
            } catch (err) {
                console.error("Failed to load standings:", err);
            }
        }

        loadStandings();

        // Prevent state updates after unmounting
        return () => {
            cancelled = true;
        };

    }, [season]);

    // Find the win-loss record by team abbreviation
    function getTeamRecord(abbreviation: string): string | undefined {

        const team = standings.find(
            team => team.abbreviation === abbreviation
        );

        return team
            ? `${team.wins}-${team.losses}`
            : undefined;
    }
    const sortedGames = sortFavoriteGames(
        games,
        isFavoriteTeam
    );

    return (
        <section>

            {/* Section header */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                    Today's Games
                </h2>

                <Link
                    to="/games"
                    className="text-sm text-orange-400 hover:text-orange-300"
                >
                    View All →
                </Link>
            </div>

            {/* Loading state */}
            {loading && (
                <p className="text-slate-400">Loading games...</p>
            )}

            {/* Error state */}
            {error && (
                <p className="text-red-400">{error}</p>
            )}

            {/* Empty state */}
            {!loading && !error && games.length === 0 && (
                <p className="text-slate-400">
                    No games scheduled today.
                </p>
            )}

            {/* Render today's games */}
            {!loading && !error && (
                <div className="max-h-[460px] space-y-3 overflow-y-auto pr-2">
                    {sortedGames.map(game => (
                        <CompactGameCard
                            key={game.id}
                            game={{
                                ...game,
                                awayTeamRecord: getTeamRecord(game.awayTeamAbbreviation),
                                homeTeamRecord: getTeamRecord(game.homeTeamAbbreviation)
                            }}
                        />
                    ))}
                </div>
            )}

        </section>
    );
}