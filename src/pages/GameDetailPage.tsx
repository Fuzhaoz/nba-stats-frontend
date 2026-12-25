import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { GameDetail } from "../types/gameDetail";
import { getGameDetail } from "../api/gameApi";
import GameHeader from "../components/GameHeader";
import { getStandings } from "../api/standingsApi";
import type { TeamRecord } from "../api/standingsApi";
import { getNBASeason } from "../utils/dateUtils";
import QuarterScores from "../components/QuarterScores";
import MatchupAnalyzer from "../components/MatchupAnalyzer";
import BoxScore from "../components/BoxScore";
import PredictionCard from "../components/PredictionCard";
import BackButton from "../components/BackButton";
import InjuryReport from "../components/InjuryReport";
import GameHighlights from "../components/GameHighlights";
export default function GameDetailPage() {
    const { gameId } = useParams<{ gameId: string }>();

    const [detail, setDetail] = useState<GameDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [standingsData, setStandingsData] = useState<{
        season: number;
        teams: TeamRecord[];
    } | null>(null);

    const season = detail
        ? getNBASeason(detail.game.date)
        : null;
    // Extract game states used by the polling effect
    const gameStatus = detail?.game.status;
    const boxScoreSynced = detail?.game.boxScoreSynced;
    const loadedGameId = detail?.game.id;

    // Load the initial game detail when the game ID changes
    useEffect(() => {
        const id = Number(gameId);

        if (!Number.isInteger(id) || id <= 0) {
            setError("Invalid game ID");
            setLoading(false);
            return;
        }

        let cancelled = false;

        // Fetch the initial game data
        async function loadGameDetail() {
            try {
                setLoading(true);
                setError(null);

                const data = await getGameDetail(id);

                if (!cancelled) {
                    setDetail(data);
                }
            } catch {
                if (!cancelled) {
                    setError("Failed to load game detail");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadGameDetail();

        return () => {
            cancelled = true;
        };
    }, [gameId]);


    // Refresh game details based on the current game status
    useEffect(() => {
        const id = Number(gameId);

        // Wait until the correct game has been loaded
        if (
            !Number.isInteger(id) ||
            id <= 0 ||
            loadedGameId !== id ||
            gameStatus === undefined
        ) return;

        // Stop polling when the final box score is available
        if (
            gameStatus === "Final" &&
            boxScoreSynced === true
        ) return;

        let cancelled = false;

        const refreshInterval =
            gameStatus === "Live" ? 15000 : 60000;

        const interval = setInterval(async () => {
            try {
                const data = await getGameDetail(id);

                if (!cancelled) {
                    setDetail(data);
                }
            } catch (error) {
                if (!cancelled) {
                    console.error(
                        "Failed to refresh game detail:",
                        error
                    );
                }
            }
        }, refreshInterval);

        // Clear the timer when dependencies change
        return () => {
            cancelled = true;
            clearInterval(interval);
        };
    }, [
        gameId,
        loadedGameId,
        gameStatus,
        boxScoreSynced
    ]);


    // Load team standings for the game's season
    useEffect(() => {
        if (season === null) return;

        let cancelled = false;

        // Fetch standings for the selected season
        async function loadStandings(season: number) {
            try {
                const data = await getStandings(season);

                if (!cancelled) {
                    setStandingsData({
                        season: season,
                        teams: data
                    });
                }
            } catch (error) {
                if (!cancelled) {
                    console.error(
                        "Failed to load standings:",
                        error
                    );
                }
            }
        }

        loadStandings(season);

        return () => {
            cancelled = true;
        };
    }, [season]);

    if (loading) {
        return <div>Loading game detail...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    if (!detail) {
        return <div>Game not found</div>;
    }

    const { game } = detail;

    const standings =
        standingsData?.season === season
            ? standingsData?.teams ?? []
            : [];

    const awayRecord = standings.find(
        (team) =>
            team.abbreviation === game.awayTeamAbbreviation
    );

    const homeRecord = standings.find(
        (team) =>
            team.abbreviation === game.homeTeamAbbreviation
    );

    return (
        <div className="flex min-w-0 flex-col gap-4 md:p-6">

            <BackButton fallback="/games" />

            <GameHeader game={{
                ...game,
                awayTeamRecord: awayRecord
                    ? `${awayRecord.wins}-${awayRecord.losses}`
                    : undefined,
                homeTeamRecord: homeRecord
                    ? `${homeRecord.wins}-${homeRecord.losses}`
                    : undefined
            }} />

            {/* Quarter scores */}
            <QuarterScores game={game} />
            {/* Official highlights for completed games */}
            {game.status === "Final" && detail.highlightVideoId && (
                <GameHighlights
                    key={`${game.id}-${detail.highlightVideoId}`}
                    videoId={detail.highlightVideoId}
                />
            )}

            {/* Show prediction earlier on mobile devices */}
            <div className="min-w-0 order-1 md:order-3 empty:hidden">
                <PredictionCard
                    key={game.id}
                    game={game}
                    spreadHome={detail.spreadHome}
                    predictionOpen={detail.predictionOpen}
                />
            </div>

            {/* Matchup analysis */}
            <div className="min-w-0 order-2 md:order-1 empty:hidden">
                <MatchupAnalyzer matchup={detail.matchup} />
            </div>

            {/* Display injury reports for upcoming games */}
            {game.status === "Upcoming" && (
                <div className="min-w-0 order-3 md:order-2 empty:hidden">
                    <InjuryReport
                        homeTeamName={game.homeTeam}
                        visitorTeamName={game.awayTeam}
                        homeInjuries={detail.homeInjuries}
                        visitorInjuries={detail.visitorInjuries}
                    />
                </div>
            )}

            {/* Box score */}
            <div className="min-w-0 order-4 empty:hidden">
                <BoxScore game={game} />
            </div>

        </div>
    );
}