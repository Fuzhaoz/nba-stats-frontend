import type { GameMatchup } from "../types/gameDetail";

interface MatchupAnalyzerProps {
    matchup: GameMatchup | null;
}

interface ComparisonStat {
    label: string;
    away: number;
    home: number;
    percentage?: boolean;
    lowerIsBetter?: boolean;
}

export default function MatchupAnalyzer({
    matchup
}: MatchupAnalyzerProps) {

    if (!matchup) {
        return null;
    }

    const { homeTeam, visitorTeam } = matchup;

    // Build comparison statistics
    const stats: ComparisonStat[] = [
        {
            label: "Points",
            away: visitorTeam.ppg,
            home: homeTeam.ppg
        },
        {
            label: "Rebounds",
            away: visitorTeam.rpg,
            home: homeTeam.rpg
        },
        {
            label: "Assists",
            away: visitorTeam.apg,
            home: homeTeam.apg
        },
        {
            label: "Field Goal %",
            away: visitorTeam.fgPct,
            home: homeTeam.fgPct,
            percentage: true
        },
        {
            label: "Three Point %",
            away: visitorTeam.fg3Pct,
            home: homeTeam.fg3Pct,
            percentage: true
        },
        {
            label: "Free Throw %",
            away: visitorTeam.ftPct,
            home: homeTeam.ftPct,
            percentage: true
        },
        {
            label: "Steals",
            away: visitorTeam.spg,
            home: homeTeam.spg
        },
        {
            label: "Blocks",
            away: visitorTeam.bpg,
            home: homeTeam.bpg
        },
        {
            label: "Turnovers",
            away: visitorTeam.turnovers,
            home: homeTeam.turnovers,
            lowerIsBetter: true
        }
    ];

    // Format statistic values
    function formatValue(
        value: number,
        percentage?: boolean
    ): string {
        return percentage
            ? `${(value * 100).toFixed(1)}%`
            : value.toFixed(1);
    }

    return (
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-4 sm:p-6">

            <h2 className="mb-6 text-xl font-semibold">
                Matchup Analyzer
            </h2>

            {/* Center the comparison content */}
            <div className="mx-auto w-full max-w-2xl">

                {/* Team information */}
                <div className="mb-6 grid grid-cols-3 items-center gap-2 text-center">

                    <h3 className="text-base font-bold sm:text-lg">
                        {visitorTeam.teamName}
                    </h3>

                    <span className="text-sm text-gray-500">
                        VS
                    </span>

                    <h3 className="text-base font-bold sm:text-lg">
                        {homeTeam.teamName}
                    </h3>

                </div>

                {/* Recent form and head-to-head records */}
                <div className="mb-6 space-y-4 border-b border-gray-800 pb-6 text-base">

                    <div className="grid grid-cols-3 items-center gap-2 text-center">

                        <span className="text-lg font-semibold">
                            {visitorTeam.last5Record}
                        </span>

                        <span className="text-gray-400">
                            Last 5 Games
                        </span>

                        <span className="text-lg font-semibold">
                            {homeTeam.last5Record}
                        </span>

                    </div>

                    <div className="grid grid-cols-3 items-center gap-2 text-center">

                        <span className="text-lg font-semibold">
                            {visitorTeam.h2hRecord}
                        </span>

                        <span className="text-gray-400">
                            Head to Head
                        </span>

                        <span className="text-lg font-semibold">
                            {homeTeam.h2hRecord}
                        </span>

                    </div>

                </div>

                {/* Statistics section header */}
                <h3 className="mb-3 text-center text-lg font-semibold">
                    Season Statistics
                </h3>

                {/* Explain the comparison indicators */}
                <div className="mb-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-gray-400">

                    <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                        Better performance
                    </span>



                </div>

                {/* Statistical comparisons */}
                <div className="space-y-5">

                    {stats.map(stat => {

                        // Determine which team performs better
                        const awayBetter = stat.lowerIsBetter
                            ? stat.away < stat.home
                            : stat.away > stat.home;

                        const homeBetter = stat.lowerIsBetter
                            ? stat.home < stat.away
                            : stat.home > stat.away;

                        // Calculate the combined statistic value
                        const total = stat.away + stat.home;

                        // Reverse proportions when lower values are better
                        const awayWidth = total > 0
                            ? (
                                (stat.lowerIsBetter
                                    ? stat.home
                                    : stat.away) / total
                            ) * 100
                            : 0;

                        const homeWidth = total > 0
                            ? (
                                (stat.lowerIsBetter
                                    ? stat.away
                                    : stat.home) / total
                            ) * 100
                            : 0;

                        return (
                            <div key={stat.label}>

                                {/* Statistic values */}
                                <div className="mb-3 grid grid-cols-3 items-center gap-2 text-center">

                                    <span className={`text-lg tabular-nums ${awayBetter
                                        ? "font-semibold text-orange-500"
                                        : "text-gray-300"
                                        }`}>
                                        {formatValue(
                                            stat.away,
                                            stat.percentage
                                        )}
                                    </span>

                                    <span className="text-sm font-medium text-gray-400 sm:text-base">
                                        {stat.label}
                                    </span>

                                    <span className={`text-lg tabular-nums ${homeBetter
                                        ? "font-semibold text-orange-500"
                                        : "text-gray-300"
                                        }`}>
                                        {formatValue(
                                            stat.home,
                                            stat.percentage
                                        )}
                                    </span>

                                </div>

                                {/* Center-aligned comparison bars */}
                                <div className="mx-auto grid w-full grid-cols-2 gap-1">

                                    {/* Away bar extends from center to left */}
                                    <div className="flex h-2.5 justify-end">

                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${awayBetter
                                                ? "bg-orange-500"
                                                : "bg-gray-500"
                                                }`}
                                            style={{
                                                width: `${awayWidth}%`
                                            }}
                                        />

                                    </div>

                                    {/* Home bar extends from center to right */}
                                    <div className="flex h-2.5 justify-start">

                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${homeBetter
                                                ? "bg-orange-500"
                                                : "bg-gray-500"
                                                }`}
                                            style={{
                                                width: `${homeWidth}%`
                                            }}
                                        />

                                    </div>

                                </div>

                            </div>
                        );
                    })}

                </div>



            </div>
        </div>
    );
}