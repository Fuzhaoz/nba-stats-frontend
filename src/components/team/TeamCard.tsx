import { Link, useLocation } from "react-router-dom";
import type { Team } from "../../api/teamApi";
import { getTeamLogo } from "../../utils/teamUtils";
import { FavoriteButton } from "../FavoriteButton";
interface TeamCardProps {
    team: Team;
}

export default function TeamCard({ team }: TeamCardProps) {
    const location = useLocation();

    return (

        <div className="relative">
        {/* Favorite button in the top-right corner */ }
            {/* Favorite button in the top-right corner */}
            <div className="absolute right-2 top-2 z-10">
                <FavoriteButton type="team" id={team.teamId} />
            </div>

        <Link
            to={`/teams/${team.teamId}`}
            state={{
                from: location.pathname + location.search
            }}
            className="flex flex-col items-center gap-3 rounded-xl
                       border border-gray-800 bg-gray-900 p-4
                       transition-colors hover:border-orange-400
                       sm:p-6"
        >
            <img
                src={getTeamLogo(team.abbreviation)}
                alt={`${team.fullName} logo`}
                className="h-16 w-16 object-contain sm:h-24 sm:w-24"
            />

            {/* Reserve two lines for every team name */}
            <h2 className="flex min-h-10 items-center justify-center
               text-center text-sm font-semibold text-white
               sm:min-h-14 sm:text-lg">
                {team.fullName}
            </h2>
            <p className="text-center text-xs text-gray-400 sm:text-sm">
                {team.conference} · {team.division}
            </p>
        </Link>
        </div>
    );
}