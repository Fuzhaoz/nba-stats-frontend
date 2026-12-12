import type { TeamRecord } from "../api/standingsApi";
import { getTeamLogo } from "../utils/teamUtils";
import { Link, useLocation } from "react-router-dom";

interface StandingsTableProps {
    title: string;
    teams: TeamRecord[];
}

export default function StandingsTable({
    title,
    teams
}: StandingsTableProps) {

    const location = useLocation();

    return (
        <section className="min-w-0">

            <h2
                className={`text-2xl font-bold ${title === "Western Conference"
                        ? "text-red-400"
                        : title === "Eastern Conference"
                            ? "text-blue-400"
                            : "text-white"
                    }`}
            >
                {title}
            </h2>

            {/* Responsive standings table */}
            <div className="w-full overflow-x-auto">

                <table className="w-full border-separate
                                  border-spacing-0 text-left
                                  text-xs tabular-nums md:text-sm">

                    <thead>
                        <tr className="text-gray-400">

                            <th className="sticky left-0 z-20
                                           border-b border-gray-700
                                           bg-slate-950 px-2 py-3">
                                RK
                            </th>

                            <th className="sticky left-9 z-20
                                           border-b border-gray-700
                                           bg-slate-950 px-2 py-3">
                                Team
                            </th>

                            {["W", "L", "PCT", "STRK"].map(column => (
                                <th
                                    key={column}
                                    className="whitespace-nowrap
                                               border-b border-gray-700
                                               px-2 py-3 text-right"
                                >
                                    {column}
                                </th>
                            ))}

                        </tr>
                    </thead>

                    <tbody>
                        {teams.map(team => {

                            // Separate playoff and play-in positions
                            const borderStyle =
                                team.conferenceRank === 6
                                    ? "border-b border-dashed border-gray-400"
                                    : team.conferenceRank === 10
                                        ? "border-b border-gray-300"
                                        : "border-b border-gray-800";

                            return (
                                <tr
                                    key={team.teamId}
                                    className="hover:bg-gray-800"
                                >

                                    {/* Fixed ranking column */}
                                    <td className={`sticky left-0 z-10
                                                   w-9 min-w-9 bg-slate-950
                                                   px-2 py-3 ${borderStyle}`}>
                                        {team.conferenceRank}
                                    </td>

                                    {/* Fixed team column */}
                                    <td className={`sticky left-9 z-10
                                                   bg-slate-950 px-2 py-3
                                                   ${borderStyle}`}>

                                        <Link
                                            to={`/teams/${team.teamId}`}
                                            state={{
                                                from: location.pathname +
                                                    location.search
                                            }}
                                            className="flex items-center gap-2
                                                       font-medium
                                                       hover:text-orange-400"
                                        >

                                            <img
                                                src={getTeamLogo(team.abbreviation)}
                                                alt={`${team.teamName} logo`}
                                                className="h-6 w-6 shrink-0
                                                           object-contain
                                                           md:h-8 md:w-8"
                                            />

                                            {/* Mobile team abbreviation */}
                                            <span className="md:hidden">
                                                {team.abbreviation}
                                            </span>

                                            {/* Desktop team name */}
                                            <span className="hidden md:inline">
                                                {team.teamName}
                                            </span>

                                        </Link>

                                    </td>

                                    <td className={`px-2 py-3 text-right ${borderStyle}`}>
                                        {team.wins}
                                    </td>

                                    <td className={`px-2 py-3 text-right ${borderStyle}`}>
                                        {team.losses}
                                    </td>

                                    <td className={`px-2 py-3 text-right ${borderStyle}`}>
                                        {team.winPercentage.toFixed(3)}
                                    </td>

                                    <td className={`px-2 py-3 text-right ${borderStyle}`}>

                                        <span className={
                                            team.streak.startsWith("W")
                                                ? "font-medium text-green-400"
                                                : team.streak.startsWith("L")
                                                    ? "font-medium text-red-400"
                                                    : "text-gray-400"
                                        }>
                                            {team.streak}
                                        </span>

                                    </td>

                                </tr>
                            );
                        })}
                    </tbody>

                </table>

            </div>

        </section>
    );
}