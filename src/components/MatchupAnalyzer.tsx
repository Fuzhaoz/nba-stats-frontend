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
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-3 md:p-6">

            <h2 className="mb-3 text-lg font-semibold md:mb-6 md:text-xl">
                Matchup Analyzer
            </h2>

            <div className="mx-auto w-full max-w-2xl">

                {/* Team information */}
                <div className="mb-3 grid grid-cols-3 items-center gap-2 text-center md:mb-6">

                    <h3 className="text-sm font-bold md:text-lg">
                        {visitorTeam.teamName}
                    </h3>

                    <span className="text-xs text-gray-500 md:text-sm">
                        VS
                    </span>

                    <h3 className="text-sm font-bold md:text-lg">
                        {homeTeam.teamName}
                    </h3>

                </div>

                {/* Recent form and head-to-head records */}
                <div className="mb-3 space-y-2 border-b border-gray-800 pb-3 md:mb-6 md:space-y-4 md:pb-6">

                    <div className="grid grid-cols-3 items-center gap-2 text-center">

                        <span className="text-base font-semibold md:text-lg">
                            {visitorTeam.last5Record}
                        </span>

                        <span className="text-xs text-gray-400 md:text-base">
                            Last 5 Games
                        </span>

                        <span className="text-base font-semibold md:text-lg">
                            {homeTeam.last5Record}
                        </span>

                    </div>

                    <div className="grid grid-cols-3 items-center gap-2 text-center">

                        <span className="text-base font-semibold md:text-lg">
                            {visitorTeam.h2hRecord}
                        </span>

                        <span className="text-xs text-gray-400 md:text-base">
                            Head to Head
                        </span>

                        <span className="text-base font-semibold md:text-lg">
                            {homeTeam.h2hRecord}
                        </span>

                    </div>

                </div>

                {/* Statistics section header */}
                <h3 className="mb-1.5 text-center text-base font-semibold md:mb-3 md:text-lg">
                    Season Statistics
                </h3>

                {/* Explain the comparison indicators */}
                <div className="mb-3 flex items-center justify-center gap-2 text-xs text-gray-400 md:mb-6 md:text-sm">

                    <span className="h-2 w-2 rounded-full bg-orange-500" />

                    Better performance

                </div>

                {/* Statistical comparisons */}
                <div className="space-y-3 md:space-y-5">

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
                                <div className="mb-1.5 grid grid-cols-[1fr_1.5fr_1fr] items-center gap-2 text-center md:mb-3">

                                    <span className={`text-sm tabular-nums md:text-lg ${awayBetter
                                            ? "font-semibold text-orange-500"
                                            : "text-gray-300"
                                        }`}>
                                        {formatValue(
                                            stat.away,
                                            stat.percentage
                                        )}
                                    </span>

                                    <span className="text-xs font-medium text-gray-400 md:text-base">
                                        {stat.label}
                                    </span>

                                    <span className={`text-sm tabular-nums md:text-lg ${homeBetter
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

                                    {/* Away comparison bar */}
                                    <div className="flex h-1.5 justify-end md:h-2.5">

                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${awayBetter
                                                    ? "bg-orange-500"
                                                    : "bg-gray-500"
                                                }`}
                                            style={{
                                                width: `${Math.min(awayWidth * 1.8, 100)}%`
                                            }}
                                        />

                                    </div>

                                    {/* Home comparison bar */}
                                    <div className="flex h-1.5 justify-start md:h-2.5">

                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${homeBetter
                                                    ? "bg-orange-500"
                                                    : "bg-gray-500"
                                                }`}
                                            style={{
                                                width: `${Math.min(homeWidth * 1.8, 100)}%`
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