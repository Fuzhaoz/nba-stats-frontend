import { getTeamLogo } from "../utils/teamUtils";

interface PredictionConfirmModalProps {
    teamName: string;
    abbreviation: string;
    spread: number;
    submitting: boolean;
    error: string | null;
    canConfirm: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function PredictionConfirmModal({
                                                   teamName,
                                                   abbreviation,
                                                   spread,
                                                   submitting,
                                                   error,
                                                   canConfirm,
                                                   onConfirm,
                                                   onCancel
                                               }: PredictionConfirmModalProps) {

    const formattedSpread =
        spread > 0 ? `+${spread}` : String(spread);

    return (
        <div className="fixed inset-0 z-50 flex items-center
            justify-center bg-black/70 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="prediction-confirm-title"
                className="w-full max-w-md rounded-2xl
                    border border-gray-700 bg-gray-900 p-6"
            >
                <h2
                    id="prediction-confirm-title"
                    className="text-xl font-semibold"
                >
                    Confirm Prediction
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                    Are you sure you want to submit this prediction?
                </p>

                <div className="my-6 flex flex-col items-center
                    gap-3 rounded-xl bg-gray-800 p-5">

                    <img
                        src={getTeamLogo(abbreviation)}
                        alt={teamName}
                        className="h-20 w-20 object-contain"
                    />

                    <span className="text-lg font-semibold">
                        {teamName}
                    </span>

                    <span className="text-3xl font-bold text-orange-500">
                        {formattedSpread}
                    </span>
                </div>

                <p className="mb-4 text-sm text-gray-400">
                    You can update your prediction before tip-off.
                </p>

                {error && (
                    <p className="mb-4 text-sm text-red-400">
                        {error}
                    </p>
                )}

                <div className="grid grid-cols-2 gap-3">

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={submitting}
                        className="rounded-lg border border-gray-600
                            py-3 font-semibold hover:bg-gray-800
                            disabled:cursor-not-allowed
                            disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={submitting || !canConfirm}
                        className="rounded-lg bg-orange-500 py-3
                            font-semibold text-white hover:bg-orange-600
                            disabled:cursor-not-allowed
                            disabled:bg-gray-700"
                    >
                        {submitting ? "Submitting..." : "Confirm"}
                    </button>

                </div>
            </div>
        </div>
    );
}