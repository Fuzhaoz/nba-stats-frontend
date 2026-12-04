interface PredictionCancelModalProps {
    cancelling: boolean;
    error: string | null;
    canConfirm: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function PredictionCancelModal({
                                                  cancelling,
                                                  error,
                                                  canConfirm,
                                                  onConfirm,
                                                  onCancel
                                              }: PredictionCancelModalProps) {

    return (
        <div className="fixed inset-0 z-50 flex items-center
                        justify-center bg-black/70 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="cancel-prediction-title"
                className="w-full max-w-md rounded-xl
                           border border-gray-700 bg-gray-900 p-6"
            >
                <h2
                    id="cancel-prediction-title"
                    className="mb-3 text-xl font-semibold"
                >
                    Cancel Prediction
                </h2>

                <p className="text-sm text-gray-400">
                    Are you sure you want to cancel your prediction?
                    You can submit a new prediction before tip-off.
                </p>

                {error && (
                    <p className="mt-4 text-sm text-red-400">
                        {error}
                    </p>
                )}

                <div className="mt-6 flex gap-3">
                    <button
                        type="button"
                        disabled={cancelling}
                        onClick={onCancel}
                        className="flex-1 rounded-lg bg-gray-700
                                   py-3 text-sm font-semibold
                                   hover:bg-gray-600
                                   disabled:opacity-50"
                    >
                        Keep Prediction
                    </button>

                    <button
                        type="button"
                        disabled={cancelling || !canConfirm}
                        onClick={onConfirm}
                        className="flex-1 rounded-lg bg-red-600
                                   py-3 text-sm font-semibold
                                   text-white hover:bg-red-700
                                   disabled:opacity-50
                                   disabled:cursor-not-allowed"
                    >
                        {cancelling
                            ? "Cancelling..."
                            : "Confirm Cancellation"}
                    </button>
                </div>
            </div>
        </div>
    );
}