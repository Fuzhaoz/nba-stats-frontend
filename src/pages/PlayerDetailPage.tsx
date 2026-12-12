
import { useEffect, useState } from "react";
import {useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import type { PlayerInjury } from "../types/playerInjury";
import { getPlayerInjury } from "../api/injuryApi";
import PlayerInjuryCard from "../components/player/PlayerInjuryCard";
import type {
    Player,
    PlayerSeasonStats as SeasonStats,
    PlayerGameLog
} from "../types/player";

import {
    getPlayerById,
    getPlayerSeasonStats,
    getPlayerGameLogs
} from "../api/playerApi";

import PlayerHeader from "../components/player/PlayerHeader";
import PlayerSeasonStats from "../components/player/PlayerSeasonStats";
import PlayerGameLogs from "../components/player/PlayerGameLogs.tsx";
import { getCurrentSeason } from "../utils/dateUtils";
export default function PlayerDetailPage() {

    const { playerId } = useParams();
    const season = getCurrentSeason();

    const [player, setPlayer] = useState<Player | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [seasonStats, setSeasonStats] =
        useState<SeasonStats | null>(null);

    const [statsLoading, setStatsLoading] =
        useState(true);

    const [statsError, setStatsError] =
        useState<string | null>(null);

    const [gameLogs, setGameLogs] =
        useState<PlayerGameLog[]>([]);

    const [logsLoading, setLogsLoading] =
        useState(true);

    const [logsError, setLogsError] =
        useState<string | null>(null);


    const [injury, setInjury] =
        useState<PlayerInjury | null>(null);

    const [injuryLoading, setInjuryLoading] =
        useState(true);

    const [injuryError, setInjuryError] =
        useState<string | null>(null);

    useEffect(() => {

        let cancelled = false;

        async function loadPlayer() {

            setLoading(true);
            setError(null);
            setPlayer(null);

            try {

                const id = Number(playerId);

                if (!Number.isSafeInteger(id) || id <= 0) {
                    throw new Error("Invalid player ID");
                }

                const data = await getPlayerById(id);

                if (!cancelled) {
                    setPlayer(data);
                }

            } catch (err) {

                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Failed to load player"
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }
        }

        loadPlayer();

        // Ignore outdated responses when the player changes.
        return () => {
            cancelled = true;
        };

    }, [playerId]);

    useEffect(() => {

        let cancelled = false;

        async function loadSeasonStats() {

            setStatsLoading(true);
            setStatsError(null);
            setSeasonStats(null);

            try {

                const id = Number(playerId);

                if (!Number.isSafeInteger(id) || id <= 0) {
                    throw new Error("Invalid player ID");
                }

                const data = await getPlayerSeasonStats(
                    id,
                    season
                );

                if (!cancelled) {
                    setSeasonStats(data);
                }

            } catch (err) {

                if (!cancelled) {
                    setStatsError(
                        err instanceof Error
                            ? err.message
                            : "Failed to load season stats"
                    );
                }

            } finally {

                if (!cancelled) {
                    setStatsLoading(false);
                }

            }
        }

        loadSeasonStats();

        // Ignore outdated season statistics responses.
        return () => {
            cancelled = true;
        };

    }, [playerId, season]);

    useEffect(() => {

        let cancelled = false;

        async function loadGameLogs() {

            setLogsLoading(true);
            setLogsError(null);
            setGameLogs([]);

            try {

                const id = Number(playerId);

                if (!Number.isSafeInteger(id) || id <= 0) {
                    throw new Error("Invalid player ID");
                }

                const data = await getPlayerGameLogs(
                    id,
                    season
                );

                if (!cancelled) {
                    setGameLogs(data);
                }

            } catch (err) {

                if (!cancelled) {
                    setLogsError(
                        err instanceof Error
                            ? err.message
                            : "Failed to load game logs"
                    );
                }

            } finally {

                if (!cancelled) {
                    setLogsLoading(false);
                }

            }
        }

        loadGameLogs();

        // Ignore outdated game log responses.
        return () => {
            cancelled = true;
        };

    }, [playerId, season]);

    useEffect(() => {

        let cancelled = false;

        // Load the latest injury information for the selected player
        async function loadPlayerInjury() {

            setInjuryLoading(true);
            setInjuryError(null);
            setInjury(null);

            try {

                const id = Number(playerId);

                if (!Number.isSafeInteger(id) || id <= 0) {
                    throw new Error("Invalid player ID");
                }

                const data = await getPlayerInjury(id);

                if (!cancelled) {
                    setInjury(data);
                }

            } catch (err) {

                if (!cancelled) {
                    setInjuryError(
                        err instanceof Error
                            ? err.message
                            : "Failed to load injury information"
                    );
                }

            } finally {

                if (!cancelled) {
                    setInjuryLoading(false);
                }

            }
        }

        loadPlayerInjury();

        // Ignore outdated injury responses when the player changes
        return () => {
            cancelled = true;
        };

    }, [playerId]);

    return (
        <section className="min-w-0 space-y-3 md:space-y-6">

            <BackButton fallback="/players" />

            {loading ? (
                <p className="text-gray-400">
                    Loading player...
                </p>
            ) : error ? (
                <p className="text-red-400">
                    {error}
                </p>
            ) : player ? (
                <>
                    <PlayerHeader player={player} />
                            {/* Player injury information */}
                            {injuryLoading ? (
                                <p className="text-gray-400">
                                    Loading injury information...
                                </p>
                            ) : injuryError ? (
                                <p className="text-red-400">
                                    {injuryError}
                                </p>
                            ) : injury ? (
                                <PlayerInjuryCard injury={injury} />
                            ) : null}
                    {/* Season averages */}
                    {statsLoading ? (
                        <p className="text-gray-400">
                            Loading season stats...
                        </p>
                    ) : statsError ? (
                        <p className="text-red-400">
                            {statsError}
                        </p>
                    ) : seasonStats ? (
                        <PlayerSeasonStats stats={seasonStats} />
                    ) : (
                        <p className="text-gray-400">
                            No season statistics available.
                        </p>
                    )}

                    {/* Recent games */}
                    {logsLoading ? (
                        <p className="text-gray-400">
                            Loading game logs...
                        </p>
                    ) : logsError ? (
                        <p className="text-red-400">
                            {logsError}
                        </p>
                    ) : (
                        <PlayerGameLogs
                            key={`${playerId}-${season}`}
                            games={gameLogs}
                            season={season}
                        />
                    )}
                </>
            ) : (
                <p className="text-gray-400">
                    Player not found.
                </p>
            )}

        </section>
    );
}
