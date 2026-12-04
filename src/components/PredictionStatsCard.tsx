import type {
    PredictionStatsResponse,
    PredictionResponse,
    PredictionStatus
} from "../types/prediction";
import WinRateRing from "./WinRateRing";

// Props for the prediction statistics card
interface PredictionStatsCardProps {
    stats: PredictionStatsResponse;
    lastFivePredictions: PredictionResponse[];
}

const pickStatusConfig: Record<
    PredictionStatus,
    { label: string; className: string }
> = {
    WIN: {
        label: "W",
        className: "bg-green-900 text-green-400"
    },
    LOSS: {
        label: "L",
        className: "bg-red-900 text-red-400"
    },
    PUSH: {
        label: "P",
        className: "bg-gray-700 text-gray-300"
    },
    PENDING: {
        label: "–",
        className: "bg-gray-700 text-gray-500"
    }
};


// Receive statistics and recent predictions from the parent
export default function PredictionStatsCard({
                                                stats,
                                                lastFivePredictions
                                            }: PredictionStatsCardProps) {

    // Additional prediction statistics
    const statItems = [
        { label: "Total Picks", value: stats.totalPredictions },
        { label: "Pending", value: stats.pending },
        { label: "Pushes", value: stats.pushes }
    ];

    // Calculate the number of empty pick slots
    const emptySlots = 5 - lastFivePredictions.length;

    return (
        <div className="bg-gray-800 rounded-xl p-4 sm:p-6">

            {/* Performance summary */}
            <div className="grid grid-cols-2 md:grid-cols-3 items-center gap-4 sm:gap-8">

                {/* Win rate */}
                <div className="flex justify-center">
                    <WinRateRing winRate={stats.winRate} />
                </div>

                {/* Overall record */}
                <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-400">
                        OVERALL RECORD
                    </p>

                    <div className="flex items-center justify-center gap-3 mt-3">
                        <span className="text-3xl sm:text-5xl font-bold text-green-400">
                            {stats.wins}
                        </span>

                        <span className="text-2xl sm:text-3xl text-gray-500">
                            –
                        </span>

                        <span className="text-3xl sm:text-5xl font-bold text-red-400">
                            {stats.losses}
                        </span>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-400 mt-2">
                        W – L
                    </p>
                </div>


                {/* Recent prediction results */}
                <div className="col-span-2 md:col-span-1 text-center">
                    <p className="text-xs sm:text-sm text-gray-400">
                        LAST 5 PICKS
                    </p>

                    <div className="flex justify-center gap-1 sm:gap-2 mt-4">
                        {/* Render recent prediction results first */}
                        {lastFivePredictions.map((prediction) => {
                            const config = pickStatusConfig[prediction.status];

                            return (
                                <div
                                    key={prediction.id}
                                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded
                flex items-center justify-center
                text-xs sm:text-sm font-semibold
                ${config.className}`}
                                >
                                    {config.label}
                                </div>
                            );
                        })}

                        {/* Fill remaining slots */}
                        {Array.from({ length: emptySlots }, (_, index) => (
                            <div
                                key={`empty-${index}`}
                                className="w-6 h-6 sm:w-8 sm:h-8 rounded
            bg-gray-700 flex items-center justify-center
            text-gray-500 text-xs sm:text-sm"
                            >
                                –
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Additional statistics */}
            <div className="grid grid-cols-3 gap-2 border-t border-gray-700 mt-4 pt-5">
                {statItems.map((item) => (
                    <div key={item.label} className="text-center">

                        <p className="text-xl sm:text-2xl font-bold text-white">
                            {item.value}
                        </p>

                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                            {item.label}
                        </p>

                    </div>
                ))}
            </div>
        </div>
    );
}