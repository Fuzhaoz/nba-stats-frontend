
import { useEffect, useState } from "react";
import PredictionStatsCard from "../components/PredictionStatsCard";
import {
    getMyPredictionStats,
    getMyPredictions
} from "../api/predictionApi";
import PredictionHistoryCard from "../components/PredictionHistoryCard";
import type {
    PredictionStatsResponse,
    PredictionResponse,
    PredictionStatus
} from "../types/prediction";
// Available prediction history filters
type PredictionFilter = "ALL" | PredictionStatus;


// Available prediction filter options
const filterOptions: {
    label: string;
    value: PredictionFilter;
}[] = [
    { label: "All", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Won", value: "WIN" },
    { label: "Lost", value: "LOSS" },
    { label: "Push", value: "PUSH" }
];


export default function MyPredictionsPage() {

    // Personal prediction statistics
    const [stats, setStats] =
        useState<PredictionStatsResponse | null>(null);

    // API request state
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Store personal prediction history
    const [predictions, setPredictions] = useState<PredictionResponse[]>([]);

    // Track prediction history request status
    const [historyLoading, setHistoryLoading] = useState(true);
    const [historyError, setHistoryError] = useState<string | null>(null);
    // Track the selected prediction filter
    const [selectedFilter, setSelectedFilter] =
        useState<PredictionFilter>("ALL");


    // Load personal prediction statistics on page mount
    useEffect(() => {
        let cancelled = false;

        async function loadStats() {
            try {
                setLoading(true);
                setError(null);

                const data = await getMyPredictionStats();

                if (!cancelled) {
                    setStats(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError("Failed to load prediction statistics");
                }
                console.error("Failed to load prediction statistics:", err);
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadStats();

        // Ignore outdated responses after unmount
        return () => {
            cancelled = true;
        };
    }, []);

    // Load personal prediction history
    useEffect(() => {
        let cancelled = false;

        async function loadHistory() {
            try {
                setHistoryLoading(true);
                setHistoryError(null);

                const data = await getMyPredictions();

                if (!cancelled) {
                    setPredictions(data);
                }
            } catch (err) {
                console.error("Failed to load prediction history:", err);

                if (!cancelled) {
                    setHistoryError("Failed to load prediction history");
                }
            } finally {
                if (!cancelled) {
                    setHistoryLoading(false);
                }
            }
        }

        loadHistory();

        // Prevent stale state updates
        return () => {
            cancelled = true;
        };
    }, []);


// Derive visible predictions from the selected filter
    const filteredPredictions = selectedFilter === "ALL"
        ? predictions
        : predictions.filter(
            (prediction) => prediction.status === selectedFilter
        );

    // Keep only settled predictions
    const settledPredictions = predictions.filter(
        (prediction) => prediction.status !== "PENDING"
    );

    // Sort settled predictions from newest to oldest
    const sortedPredictions = [...settledPredictions].sort(
        (a, b) =>
            new Date(b.datetime ?? b.date).getTime() -
            new Date(a.datetime ?? a.date).getTime()
    );
    // Take the five most recent settled predictions
    const lastFivePredictions = sortedPredictions.slice(0, 5);
    // Display loading state
    if (loading) {
        return <p>Loading prediction statistics...</p>;
    }

// Display API error
    if (error) {
        return <p className="text-red-400">{error}</p>;
    }

// Handle unavailable statistics
    if (!stats) {
        return <p>No prediction statistics available.</p>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">
                My Predictions
            </h1>


            {/* Pass statistics and recent predictions to the child */}
            <PredictionStatsCard
                stats={stats}
                lastFivePredictions={lastFivePredictions}
            />
            {/* Personal prediction history */}
            <section className="space-y-4">

                <h2 className="text-xl font-bold text-white">
                    Prediction History
                </h2>

                {/* Prediction status filters */}
                <div className="flex flex-wrap gap-2">
                    {filterOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            aria-pressed={selectedFilter === option.value}
                            onClick={() => setSelectedFilter(option.value)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedFilter === option.value
                                    ? "bg-orange-500 text-white"
                                    : "bg-gray-800 text-gray-400 hover:text-white"
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>

                {/* Loading state */}
                {historyLoading && (
                    <p className="text-gray-400">
                        Loading prediction history...
                    </p>
                )}

                {/* Error state */}
                {historyError && (
                    <p className="text-red-400">
                        {historyError}
                    </p>
                )}

                {/* Display an appropriate empty message */}
                {!historyLoading && !historyError && filteredPredictions.length === 0 && (
                    <p className="text-gray-400 py-6 text-center">
                        {predictions.length === 0
                            ? "You haven't made any predictions yet."
                            : "No predictions match the selected filter."
                        }
                    </p>
                )}

                {/* Render prediction cards */}
                {/* Display the list only when matching records exist */}
                {!historyLoading && !historyError && filteredPredictions.length > 0 && (
                    <div className="bg-gray-900 rounded-xl divide-y divide-gray-800 overflow-hidden">
                        {/* Prediction history column headers */}
                        <div className="hidden md:grid grid-cols-[1fr_2fr_2fr_1fr_80px] items-center gap-4 px-4 py-3 text-xs font-semibold text-gray-400 uppercase">
                            <span>Date</span>
                            <span>Matchup</span>
                            <span>Your Pick</span>
                            <span>Score</span>
                            <span className="text-right">Result</span>
                        </div>
                        {/* Render predictions matching the selected filter */}
                        {filteredPredictions.map((prediction) => (
                            <PredictionHistoryCard
                                key={prediction.id}
                                prediction={prediction}
                            />
                        ))}
                    </div>
                )}

            </section>
        </div>

    );
}