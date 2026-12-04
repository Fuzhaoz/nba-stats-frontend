import type { PredictionResponse } from "../types/prediction";
import PredictionStatusBadge from "./PredictionStatusBadge";
import { getTeamLogo } from "../utils/teamUtils";
import { Link, useLocation } from "react-router-dom";

// Props for an individual prediction card
interface PredictionHistoryCardProps {
    prediction: PredictionResponse;
}

// Display an individual prediction record
export default function PredictionHistoryCard({
                                                  prediction
                                              }: PredictionHistoryCardProps) {

    // Get the current page location
    const location = useLocation();

    // Determine the selected team
    const isHome = prediction.side === "HOME";

    const predictedTeam = isHome
        ? prediction.homeTeamName
        : prediction.awayTeamName;

    // Convert the home spread to the selected team's spread
    const predictedSpread = isHome
        ? prediction.spreadHomeSnapshot
        : -prediction.spreadHomeSnapshot;

    // Format the spread for display
    const formattedSpread = predictedSpread > 0
        ? `+${predictedSpread}`
        : String(predictedSpread);

    // Get team logos
    const homeLogo = getTeamLogo(
        prediction.homeTeamAbbreviation ?? ""
    );

    const awayLogo = getTeamLogo(
        prediction.awayTeamAbbreviation ?? ""
    );

    return (
        <Link
            to={`/games/${prediction.gameId}`}
            state={{ from: location.pathname + location.search }}
            className="block px-4 py-5 hover:bg-gray-800 transition-colors"
        >
            <div className="grid grid-cols-2 md:grid-cols-[1fr_2fr_2fr_1fr_80px] items-center gap-4">

                {/* Game date */}
                <p className="text-sm text-gray-400">
                    {prediction.date}
                </p>

                {/* Game matchup */}
                <div className="flex items-center gap-2">
                    {awayLogo && (
                        <img
                            src={awayLogo}
                            alt={prediction.awayTeamName ?? "Away team"}
                            className="w-8 h-8 object-contain"
                        />
                    )}

                    <span className="text-sm font-semibold">
                    {prediction.awayTeamAbbreviation}
                </span>

                    <span className="text-gray-500 text-xs">@</span>

                    {homeLogo && (
                        <img
                            src={homeLogo}
                            alt={prediction.homeTeamName ?? "Home team"}
                            className="w-8 h-8 object-contain"
                        />
                    )}

                    <span className="text-sm font-semibold">
                    {prediction.homeTeamAbbreviation}
                </span>
                </div>

                {/* Selected team and spread */}
                <div>
                    <p className="text-xs text-gray-400">
                        Your Pick
                    </p>

                    <p className="text-sm font-semibold text-white">
                        {predictedTeam} {formattedSpread}
                    </p>
                </div>

                {/* Game score */}
                <div>
                    <p className="font-semibold text-white">
                        {prediction.awayTeamScore ?? "–"}
                        {" - "}
                        {prediction.homeTeamScore ?? "–"}
                    </p>

                    <p className="text-xs text-gray-400">
                        {prediction.gameStatus}
                    </p>
                </div>

                {/* Prediction result */}
                <div className="col-span-2 md:col-span-1 text-right">
                    <PredictionStatusBadge status={prediction.status} />
                </div>

            </div>
        </Link>
    );
}