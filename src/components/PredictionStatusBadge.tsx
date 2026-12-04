import type { PredictionStatus } from "../types/prediction";


interface PredictionStatusBadgeProps {
    status: PredictionStatus;
}

const statusConfig = {
    PENDING: {
        label: "Pending",
        className: "bg-gray-500/10 text-gray-400"
    },
    WIN: {
        label: "Won",
        className: "bg-green-500/10 text-green-400"
    },
    LOSS: {
        label: "Lost",
        className: "bg-red-500/10 text-red-400"
    },
    PUSH: {
        label: "Push",
        className: "bg-gray-500/10 text-gray-400"
    }
};


export default function PredictionStatusBadge({
                                                  status
                                              }: PredictionStatusBadgeProps) {

    const config = statusConfig[status];

    return (
        <span
            className={`rounded-full px-3 py-1
                text-xs font-semibold ${config.className}`}
        >
            {config.label}
        </span>
    );
}
