import type { Game } from "../types/game";
import { useState, useEffect } from "react";
import { getTeamLogo } from "../utils/teamUtils";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import {
    submitPrediction,
    getMyPredictionByGame,
    cancelPrediction
} from "../api/predictionApi";
import { ApiError } from "../api/apiClient";
import type {
    PredictionSide,
    PredictionResponse
} from "../types/prediction";
import PredictionConfirmModal from "./PredictionConfirmModal";
import PredictionCancelModal from "./PredictionCancelModal";
import PredictionStatusBadge from "./PredictionStatusBadge";

interface PredictionCardProps {
    game: Game;
    spreadHome: number | null;
    predictionOpen: boolean;
}

export default function PredictionCard({
                                           game,
                                           spreadHome,
                                           predictionOpen
                                       }: PredictionCardProps) {

    const [selectedSide, setSelectedSide] =
        useState<PredictionSide | null>(null);

    const [submitting, setSubmitting] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    const [success, setSuccess] =
        useState<string | null>(null);

    const {
        user,
        isAuthenticated,
        loading: authLoading
    } = useAuth();
    const [showConfirmModal, setShowConfirmModal] =
        useState(false);

    const [savedPrediction, setSavedPrediction] =
        useState<PredictionResponse | null>(null);

    const [predictionLoading, setPredictionLoading] =
        useState(true);

    const [predictionLoadError, setPredictionLoadError] =
        useState<string | null>(null);

    const [cancelling, setCancelling] =
        useState(false);
    const [showCancelModal, setShowCancelModal] =
        useState(false);
    const isProcessing = submitting || cancelling;
    const isAwaitingSettlement =
        game.status === "Final" &&
        savedPrediction?.status === "PENDING";
    // Restore the saved prediction for the current user and game.
    useEffect(() => {
        if (authLoading) {
            return;
        }

        setSavedPrediction(null);
        setSelectedSide(null);
        setPredictionLoadError(null);
        setShowConfirmModal(false);
        setShowCancelModal(false);
        setError(null);
        setSuccess(null);

        if (!isAuthenticated) {
            setPredictionLoading(false);
            return;
        }

        let cancelled = false;

        async function loadPrediction() {
            try {
                setPredictionLoading(true);

                const prediction =
                    await getMyPredictionByGame(game.id);

                if (!cancelled) {
                    setSavedPrediction(prediction);
                    setSelectedSide(prediction?.side ?? null);
                }

            } catch {
                if (!cancelled) {
                    setPredictionLoadError(
                        "Failed to load saved prediction."
                    );
                }
            }

            finally {
                if (!cancelled) {
                    setPredictionLoading(false);
                }
            }
        }

        loadPrediction();

        return () => {
            cancelled = true;
        };

    }, [game.id, user?.id, isAuthenticated, authLoading, game.status]);

    useEffect(() => {
        if (!isAuthenticated || !isAwaitingSettlement) {
            return;
        }
        let cancelled = false;
        let inFlight = false;
        const intervalId = setInterval(async () => {
            if (cancelled || inFlight) return;

            inFlight = true;
            try {
                const prediction = await getMyPredictionByGame(game.id);

                if (!cancelled && prediction) {
                    setSavedPrediction(prediction);
                }
            } catch (err) {
                console.error("Failed to refresh prediction:", err);
            }
            finally {
                inFlight = false;
            }
        }, 30000);

        return () => {
            cancelled = true;
            clearInterval(intervalId);
        };

    }, [game.id, user?.id, isAuthenticated, isAwaitingSettlement]);

// Submit the selected prediction to the backend.
    async function handleSubmit() {

        if (
            !isAuthenticated ||
            authLoading ||
            predictionLoading ||
            predictionLoadError ||
            !predictionOpen ||
            !selectedSide ||
            isProcessing
        ) {
            return;
        }

        try {
            setSubmitting(true);
            setError(null);
            setSuccess(null);

            await submitPrediction({
                gameId: game.id,
                side: selectedSide
            });

            setShowConfirmModal(false);
            setSuccess("Prediction saved successfully.");

// Refresh the saved prediction after a successful submission.
            try {
                const prediction =
                    await getMyPredictionByGame(game.id);

                if (prediction) {
                    setSavedPrediction(prediction);
                    setSelectedSide(prediction.side);
                } else {
                    setPredictionLoadError(
                        "Prediction saved. Please refresh the page."
                    );
                }
            } catch {
                setPredictionLoadError(
                    "Prediction saved, but failed to refresh. Please refresh the page."
                );
            }

        } catch (err) {

            if (err instanceof ApiError && err.status === 409) {
                setError("Prediction is closed or spread is unavailable.");
            } else if (err instanceof ApiError && err.status === 401) {
                setError("Please sign in again.");
            } else {
                setError("Failed to submit prediction.");
            }

        } finally {
            setSubmitting(false);
        }
    }

    // Cancel the saved prediction before tipoff.
    async function handleCancelPrediction() {

        if (
            !isAuthenticated ||
            authLoading ||
            predictionLoading ||
            predictionLoadError ||
            !predictionOpen ||
            !savedPrediction ||
            savedPrediction.status !== "PENDING" ||
            isProcessing
        ) {
            return;
        }

        try {
            setCancelling(true);
            setError(null);
            setSuccess(null);

            await cancelPrediction(game.id);

            setSavedPrediction(null);
            setSelectedSide(null);
            setShowCancelModal(false);

            setSuccess("Prediction cancelled successfully.");

        } catch (err) {

            if (err instanceof ApiError && err.status === 409) {
                setError("Prediction can no longer be cancelled.");
            } else if (err instanceof ApiError && err.status === 404) {
                setError("Prediction not found. Please refresh the page.");
            } else if (err instanceof ApiError && err.status === 401) {
                setError("Please sign in again.");
            } else {
                setError("Failed to cancel prediction.");
            }

        } finally {
            setCancelling(false);
        }
    }

    const predictedTeam = savedPrediction?.side === "HOME"
        ? game.homeTeam
        : game.awayTeam;

    const predictedSpread = savedPrediction
        ? savedPrediction.side === "HOME"
            ? savedPrediction.spreadHomeSnapshot
            : -savedPrediction.spreadHomeSnapshot
        : null;


    // Only display prediction options before the game starts
    if (game.status !== "Upcoming") {
        if (
            game.status === "Final" &&
            !authLoading &&
            !predictionLoading &&
            !predictionLoadError &&
            !savedPrediction
        ) {
            return null;
        }
        return (
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-3 md:p-6">
                <h2 className="mb-2 text-lg font-semibold">
                    Game Prediction
                </h2>

                <p className="text-sm text-gray-400">
                    Prediction is closed.
                </p>
                {isAuthenticated && predictionLoading && (
                    <p className="mt-3 text-sm text-gray-400">
                        Loading your prediction...
                    </p>
                )}
                {isAuthenticated && !predictionLoading && predictionLoadError && (
                    <p className="mt-3 text-sm text-red-400">
                        {predictionLoadError}
                    </p>
                )}
                {savedPrediction && predictedSpread !== null && (
                    <div className="mt-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">
                                Your Prediction
                            </p>

                            <p className="text-lg font-semibold">
                                {predictedTeam} {formatSpread(predictedSpread)}
                            </p>
                        </div>

                        <PredictionStatusBadge
                            status={savedPrediction.status}
                        />
                    </div>
                )}
            </div>
        );
    }


    // Handle unavailable spread data
    if (spreadHome === null) {
        return (
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-3 md:p-6">
                <h2 className="mb-2 text-lg font-semibold">
                    Game Prediction
                </h2>

                <p className="text-sm text-gray-400">
                    Spread unavailable.
                </p>
            </div>
        );
    }
    const spreadAway = -spreadHome;
    // Check whether the current selection differs from the saved prediction.
    const hasChanges =
        savedPrediction === null ||
        selectedSide !== savedPrediction.side ||
        spreadHome !== savedPrediction.spreadHomeSnapshot;

    function formatSpread(spread: number): string {
        return spread > 0 ? `+${spread}` : String(spread);
    }
    // Render a responsive selectable team option.
    function renderTeamOption(
        side: PredictionSide,
        teamName: string,
        abbreviation: string,
        spread: number
    ) {
        const isSelected = selectedSide === side;

        return (
            <button
                type="button"
                disabled={
                    !predictionOpen ||
                    isProcessing ||
                    authLoading ||
                    predictionLoading ||
                    !!predictionLoadError
                }
                onClick={() => {
                    setSelectedSide(prev =>
                        prev === side ? null : side
                    );
                    setError(null);
                    setSuccess(null);
                }}
                className={`flex min-w-0 items-center gap-2
                rounded-xl border p-2.5 transition-colors
                disabled:cursor-not-allowed
                md:flex-col md:gap-3 md:p-4 ${isSelected
                        ? "border-orange-500 bg-orange-500/10"
                        : "border-gray-700 bg-gray-800 hover:border-gray-500"
                    }`}
            >
                <img
                    src={getTeamLogo(abbreviation)}
                    alt={teamName}
                    className="h-10 w-10 shrink-0 object-contain md:h-16 md:w-16"
                />

                <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5 md:items-center md:gap-2">

                    <span className="break-words text-left text-sm font-semibold md:text-center md:text-base">
                        {teamName}
                    </span>

                    <span className="text-lg font-bold tabular-nums md:text-2xl">
                        {formatSpread(spread)}
                    </span>

                    <span className="text-[10px] text-gray-400 md:text-xs">
                        {side}
                    </span>

                </div>
            </button>
        );
    }
    return (
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-3 md:p-6">

            <h2 className="mb-2 text-lg font-semibold">
                Game Prediction
            </h2>
            {/* Display the currently saved prediction */}
            {savedPrediction && (
                <div className="mb-4 flex items-center justify-between gap-3
                    rounded-lg border border-green-500/30
                    bg-green-500/10 p-3 text-sm text-green-400">

                    <div>
                        Your prediction:{" "}
                        <span className="font-semibold">
                {savedPrediction.side === "HOME"
                    ? game.homeTeam
                    : game.awayTeam}{" "}

                            {formatSpread(
                                savedPrediction.side === "HOME"
                                    ? savedPrediction.spreadHomeSnapshot
                                    : -savedPrediction.spreadHomeSnapshot
                            )}
            </span>
                    </div>

                    {predictionOpen &&
                        isAuthenticated &&
                        savedPrediction.status === "PENDING" && (
                            <button
                                type="button"
                                disabled={
                                    isProcessing ||
                                    authLoading ||
                                    predictionLoading ||
                                    !!predictionLoadError
                                }
                                onClick={() => {
                                    setError(null);
                                    setSuccess(null);
                                    setShowCancelModal(true);
                                }}
                                className="text-sm text-red-400
                               hover:text-red-300 hover:underline
                               disabled:opacity-50
                               disabled:cursor-not-allowed"
                            >
                                Cancel Prediction
                            </button>
                        )}
                </div>
            )}
            <div className="grid grid-cols-2 gap-2 md:gap-4">
                {renderTeamOption(
                    "AWAY",
                    game.awayTeam,
                    game.awayTeamAbbreviation,
                    spreadAway
                )}

                {renderTeamOption(
                    "HOME",
                    game.homeTeam,
                    game.homeTeamAbbreviation,
                    spreadHome
                )}
            </div>

            {authLoading ? (
                <p className="mt-4 text-center text-sm text-gray-400">
                    Checking authentication...
                </p>
            ) : !predictionOpen ? (
                <p className="mt-4 text-center text-sm text-gray-400">
                    Prediction is closed.
                </p>
            ) : !isAuthenticated ? (
                <Link
                    to="/login"
                    className="mt-4 block w-full rounded-lg
        bg-orange-500 py-2.5 md:py-3 text-center font-semibold
        text-white hover:bg-orange-600"
                >
                    Sign in to predict
                </Link>
            ) : predictionLoading ? (
                <p className="mt-4 text-center text-sm text-gray-400">
                    Loading your prediction...
                </p>
            ) : predictionLoadError ? (
                <p className="mt-4 text-center text-sm text-red-400">
                    {predictionLoadError}
                </p>
            ) : (
                <button
                    type="button"
                    onClick={() => {
                        setError(null);
                        setSuccess(null);
                        setShowConfirmModal(true);
                    }}
                    disabled={
                        !selectedSide ||
                        isProcessing ||
                        !hasChanges
                    }
                    className="mt-4 w-full rounded-lg
        bg-orange-500 py-2.5 md:py-3 font-semibold text-white
        hover:bg-orange-600
        disabled:cursor-not-allowed
        disabled:bg-gray-700
        disabled:text-gray-400"
                >
                    {submitting
                        ? "Submitting..."
                        : savedPrediction
                            ? hasChanges
                                ? "Update Prediction"
                                : "Prediction Submitted ✓"
                            : "Submit Prediction"}
                </button>
            )}

            {/* Display error message */}
            {error && (
                <p className="mt-3 text-center text-sm text-red-400">
                    {error}
                </p>
            )}

            {/* Display success message */}
            {success && (
                <p className="mt-3 text-center text-sm text-green-400">
                    {success}
                </p>
            )}

            <p className="mt-3 text-center text-xs text-gray-400">
                You can change your prediction before tip-off.
            </p>
            {/* Display prediction confirmation modal */}
            {showConfirmModal && selectedSide && (
                <PredictionConfirmModal
                    teamName={
                        selectedSide === "HOME"
                            ? game.homeTeam
                            : game.awayTeam
                    }
                    abbreviation={
                        selectedSide === "HOME"
                            ? game.homeTeamAbbreviation
                            : game.awayTeamAbbreviation
                    }
                    spread={
                        selectedSide === "HOME"
                            ? spreadHome
                            : spreadAway
                    }
                    submitting={submitting}
                    error={error}
                    canConfirm={
                        isAuthenticated &&
                        !authLoading &&
                        !cancelling &&
                        predictionOpen
                    }
                    onConfirm={handleSubmit}
                    onCancel={() => {
                        setShowConfirmModal(false);
                        setError(null);
                    }}
                />
            )}
            {/* Display cancellation confirmation modal */}
            {showCancelModal && savedPrediction && (
                <PredictionCancelModal
                    cancelling={cancelling}
                    error={error}
                    canConfirm={
                        isAuthenticated &&
                        !authLoading &&
                        !predictionLoading &&
                        !predictionLoadError &&
                        predictionOpen &&
                        !submitting
                    }
                    onConfirm={handleCancelPrediction}
                    onCancel={() => {
                        setShowCancelModal(false);
                        setError(null);
                    }}
                />
            )}
        </div>

    );
}
