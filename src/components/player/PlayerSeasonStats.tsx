import type { PlayerSeasonStats as SeasonStats } from "../../types/player";

interface PlayerSeasonStatsProps {
    stats: SeasonStats;
}

export default function PlayerSeasonStats({
    stats
}: PlayerSeasonStatsProps) {

    // Primary season statistics.
    const primaryStats = [
        { label: "PPG", value: stats.ppg, description: "Points" },
        { label: "RPG", value: stats.rpg, description: "Rebounds" },
        { label: "APG", value: stats.apg, description: "Assists" }
    ];

    // Secondary season statistics.
    const secondaryStats = [
        { label: "GP", value: stats.gamesPlayed },
        { label: "MPG", value: stats.mpg.toFixed(1) },
        { label: "SPG", value: stats.spg.toFixed(1) },
        { label: "BPG", value: stats.bpg.toFixed(1) },
        { label: "FG%", value: `${stats.fgPct.toFixed(1)}%` },
        { label: "3P%", value: `${stats.fg3Pct.toFixed(1)}%` },
        { label: "FT%", value: `${stats.ftPct.toFixed(1)}%` },
        { label: "TOV", value: stats.tov.toFixed(1) }
    ];

    const seasonLabel =
        `${stats.season}-${String(stats.season + 1).slice(-2)}`;

    return (
        <section className="min-w-0 space-y-3 rounded-2xl border border-gray-800 bg-gray-950 p-3 md:space-y-5 md:p-6">

            {/* Section heading */}
            <div className="flex flex-wrap items-center justify-between gap-1 md:gap-2">

                <h2 className="text-base font-bold text-white md:text-xl">
                    Season Averages
                </h2>

                <span className="text-xs text-gray-400 md:text-sm">
                    {seasonLabel} Regular Season
                </span>

            </div>

            {/* Primary statistics */}
            <div className="grid grid-cols-3 gap-2 md:gap-4">

                {primaryStats.map(stat => (
                    <div
                        key={stat.label}
                        className="min-w-0 rounded-xl bg-gray-900 px-2 py-3 text-center md:p-6"
                    >
                        <p className="text-xs font-medium text-gray-400 md:text-sm">
                            {stat.label}
                        </p>

                        <p className="my-1 text-2xl font-black text-white md:my-2 md:text-5xl">
                            {stat.value.toFixed(1)}
                        </p>

                        <p className="text-[11px] text-gray-500 md:text-sm">
                            {stat.description}
                        </p>
                    </div>
                ))}

            </div>

            {/* Secondary statistics */}
            <div className="grid grid-cols-4 gap-x-2 gap-y-3 border-t border-gray-800 pt-3 md:grid-cols-8 md:gap-x-4 md:gap-y-6 md:pt-5">

                {secondaryStats.map(stat => (
                    <div
                        key={stat.label}
                        className="space-y-0.5 text-center md:space-y-1"
                    >
                        <p className="text-xs text-gray-400 md:text-sm">
                            {stat.label}
                        </p>

                        <p className="text-sm font-bold text-white md:text-xl">
                            {stat.value}
                        </p>
                    </div>
                ))}

            </div>

        </section>
    );
}