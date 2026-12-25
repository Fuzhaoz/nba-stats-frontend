import { Info } from "lucide-react";

export default function RatingInfo() {

    return (
        <details className="relative">

            <summary className="flex cursor-pointer list-none
                items-center gap-1.5 text-sm text-gray-400
                hover:text-orange-400
                [&::-webkit-details-marker]:hidden">

                <Info size={16} />
                Rating

            </summary>

            <div className="absolute right-0 top-full z-20 mt-2
                w-64 rounded-lg border border-slate-700
                bg-slate-800 p-4 text-sm text-gray-300 shadow-xl">

                <h3 className="mb-2 font-semibold text-white">
                    How Rating Works
                </h3>

                <p className="leading-relaxed">
                    Rating adjusts your win rate based on
                    the number of completed predictions.
                    It starts at a baseline of 50.
                </p>

                <p className="mt-3 text-xs text-gray-400">
                    Complete at least 3 predictions with a win
                    or loss to qualify for the leaderboard.
                </p>

            </div>

        </details>
    );
}