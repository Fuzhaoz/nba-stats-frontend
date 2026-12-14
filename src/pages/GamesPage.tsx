
import { useEffect, useState } from "react";
import { getGamesByDate, getPredictableGames } from "../api/gameApi";
import { getStandings } from "../api/standingsApi";
import GameCard from "../components/GameCard";
import WeekCalendar from "../components/WeekCalendar";
import type { Game, PredictableGame } from "../types/game";
import type { TeamRecord } from "../api/standingsApi";
import { useFavorites } from "../hooks/useFavorites";
import { sortFavoriteGames } from "../utils/favoriteUtils";
import { useAuth } from "../hooks/useAuth";
import { getMyPredictions } from "../api/predictionApi";
import type { PredictionResponse } from "../types/prediction";
import {
    getTodayDate,
    getNBASeason,
    getLocalDateRange,
    addDays
} from "../utils/dateUtils";
import { Link, useSearchParams } from "react-router-dom";

// Retrieve predictable games for the next seven days
async function loadAvailablePredictions(): Promise<PredictableGame[]> {
    const today = getTodayDate();
    const { from } = getLocalDateRange(today);
    const { from: to } = getLocalDateRange(addDays(today, 7));

    return getPredictableGames(from, to);
}

// Format the game date in the user's local timezone
function formatPredictionDate(datetime: string): string {
    return new Date(datetime).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

export default function GamesPage() {

    // Access the favorite team checker
    const { isFavoriteTeam } = useFavorites();
    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const { user, isAuthenticated, loading: authLoading } = useAuth();

    const [myPredictions, setMyPredictions] =
        useState<PredictionResponse[]>([]);
    // Store games available for prediction
    const [predictableGames, setPredictableGames] =
        useState<PredictableGame[]>([]);

    const selectedDate = searchParams.get("date") || getTodayDate();

    // Determine whether prediction mode is enabled
    const isPredictionMode =
        searchParams.get("filter") === "predictable";
    // Load saved predictions for the current user
    useEffect(() => {
        let cancelled = false;

        setMyPredictions([]);

        if (!isPredictionMode || authLoading || !isAuthenticated) {
            return;
        }

        async function loadMyPredictions() {
            try {
                const data = await getMyPredictions();

                if (!cancelled) {
                    setMyPredictions(data);
                }
            } catch (error) {
                console.error("Failed to load predictions:", error);
            }
        }

        void loadMyPredictions();

        return () => {
            cancelled = true;
        };
    }, [isPredictionMode, isAuthenticated, authLoading, user?.id]);

    // Index predictions by game ID for quick lookup
    const predictionMap = new Map(
        myPredictions.map(prediction => [
            prediction.gameId,
            prediction
        ])
    );

    function setSelectedDate(date: string) {
        // Preserve existing URL parameters
        const params = new URLSearchParams(searchParams);

        params.set("date", date);
        setSearchParams(params, { replace: true });
    }

    const [standingsData, setStandingsData] = useState<{
        season: number;
        teams: TeamRecord[];
    } | null>(null);

    const season = getNBASeason(
        isPredictionMode ? getTodayDate() : selectedDate
    );

    const hasLiveGames = games.some(
        game => game.status === "Live"
    );

    const hasUnfinishedGames = games.some(
        game => game.status !== "Final"
    );

    // Load standings for the current season
    useEffect(() => {
        let cancelled = false;

        async function loadStandings() {
            try {
                const data = await getStandings(season);

                if (!cancelled) {
                    setStandingsData({
                        season,
                        teams: data
                    });
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Failed to load standings:", error);
                }
            }
        }

        loadStandings();

        return () => {
            cancelled = true;
        };
    }, [season]);

    // Load games based on the current page mode
    useEffect(() => {
        let cancelled = false;

        async function loadGames() {
            try {
                setLoading(true);
                setError(null);

                if (isPredictionMode) {
                    // Load all available prediction games
                    const data = await loadAvailablePredictions();

                    if (!cancelled) {
                        setPredictableGames(data);
                    }
                } else {
                    // Load games for the selected date
                    const data = await getGamesByDate(selectedDate);

                    if (!cancelled) {
                        setGames(data);
                    }
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Failed to load games:", error);
                    setError("Failed to load games.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadGames();

        return () => {
            cancelled = true;
        };
    }, [selectedDate, isPredictionMode]);

    // Refresh games based on the current mode
    useEffect(() => {
        if (loading || error) {
            return;
        }

        const today = getTodayDate();
        const isPastDate = selectedDate < today;

        // Stop refreshing completed historical games
        if (
            !isPredictionMode &&
            isPastDate &&
            !hasUnfinishedGames
        ) {
            return;
        }

        const refreshInterval = isPredictionMode
            ? 60000
            : hasLiveGames
                ? 15000
                : 60000;

        let cancelled = false;
        let inFlight = false;

        async function refreshGames() {
            // Prevent overlapping requests
            if (cancelled || inFlight) {
                return;
            }

            inFlight = true;

            try {
                if (isPredictionMode) {
                    const data = await loadAvailablePredictions();

                    if (!cancelled) {
                        setPredictableGames(data);
                    }
                } else {
                    const data = await getGamesByDate(selectedDate);

                    if (!cancelled) {
                        setGames(data);
                    }
                }
            } catch (error) {
                console.error("Failed to refresh games:", error);
            } finally {
                inFlight = false;
            }
        }

        const intervalId = setInterval(() => {
            void refreshGames();
        }, refreshInterval);

        return () => {
            cancelled = true;
            clearInterval(intervalId);
        };
    }, [
        selectedDate,
        isPredictionMode,
        hasLiveGames,
        hasUnfinishedGames,
        loading,
        error
    ]);

    const standings =
        standingsData?.season === season
            ? standingsData.teams
            : [];

    // Render a game card with an optional spread
    function renderGameCard(game: Game, spreadHome?: number) {
        const awayRecord = standings.find(
            team => team.abbreviation === game.awayTeamAbbreviation
        );

        const homeRecord = standings.find(
            team => team.abbreviation === game.homeTeamAbbreviation
        );

        return (
            <GameCard
                key={game.id}
                spreadHome={spreadHome}
                prediction={
                    isPredictionMode && isAuthenticated
                        ? predictionMap.get(game.id)
                        : undefined
                }
                game={{
                    ...game,
                    awayTeamRecord: awayRecord
                        ? `${awayRecord.wins}-${awayRecord.losses}`
                        : undefined,
                    homeTeamRecord: homeRecord
                        ? `${homeRecord.wins}-${homeRecord.losses}`
                        : undefined
                }}
            />
        );
    }

    // Sort prediction games by tip-off time
    const sortedPredictionGames = [...predictableGames].sort(
        (a, b) =>
            new Date(a.game.datetime).getTime() -
            new Date(b.game.datetime).getTime()
    );

    // Group prediction games by local date
    const groupedPredictionGames: Record<string, PredictableGame[]> = {};

    for (const item of sortedPredictionGames) {
        const date = formatPredictionDate(item.game.datetime);

        if (!groupedPredictionGames[date]) {
            groupedPredictionGames[date] = [];
        }

        groupedPredictionGames[date].push(item);
    }

    const displayedGames = isPredictionMode
        ? predictableGames.map(item => item.game)
        : games;

    const sortedGames = sortFavoriteGames(
        games,
        isFavoriteTeam
    );

    return (
        <div className="space-y-4 md:space-y-6">
            {/* Render the header based on the current mode */}
            {isPredictionMode ? (
                <div className="mb-8 space-y-3">
                    <Link
                        to="/leaderboard"
                        className="text-sm text-gray-400 hover:text-orange-400"
                    >
                        ← Back to Prediction Challenge
                    </Link>

                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        Make a Prediction
                    </h1>

                    <p className="text-sm text-gray-400">
                        Choose an available game and make your pick before tip-off.
                    </p>
                </div>
            ) : (
                <h1></h1>
            )}

            {/* Show the calendar only in regular games mode */}
            {!isPredictionMode && (
                <WeekCalendar
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                />
            )}

            {loading ? (
                <p className="py-10 text-center text-slate-400">
                    Loading games...
                </p>
            ) : error ? (
                <p className="py-10 text-center text-red-400">
                    {error}
                </p>
            ) : displayedGames.length === 0 ? (
                <p className="py-10 text-center text-slate-400">
                    {isPredictionMode
                        ? "No games are currently available for prediction. Please check back later."
                        : "No games scheduled for this date."}
                </p>
            ) : isPredictionMode ? (
                <div className="space-y-8">
                    {/* Display prediction games grouped by date */}
                    {Object.entries(groupedPredictionGames).map(
                        ([date, items]) => (
                            <section key={date} className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h2 className="text-xl font-semibold text-white">
                                        {date}
                                    </h2>

                                    <span className="text-sm text-gray-400">
                                        {items.length} available {items.length === 1 ? "game" : "games"}
                                    </span>
                                </div>

                                <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
                                    {/* Pass game information and spread to the card */}
                                    {items.map(item =>
                                        renderGameCard(item.game, item.spreadHome)
                                    )}
                                </div>
                            </section>
                        )
                    )}
                </div>
            ) : (
                <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
                    {/* Render favorite games first */}
                    {sortedGames.map(game => renderGameCard(game))}
                </div>
            )}
        </div>
    );
}
