import { useEffect, useState } from "react";
import {
    getActivePlayers,
    searchPlayers
} from "../api/playerApi";
import type { Player } from "../types/player";
import PlayerCard from "../components/player/PlayerCard";
import { getAllTeams } from "../api/teamApi";
import type { Team } from "../api/teamApi";
import { Link } from "react-router-dom";
import { FavoriteButton } from "../components/FavoriteButton";
import { useFavorites } from "../hooks/useFavorites";
import { useAuth } from "../hooks/useAuth";

export default function PlayersPage() {

    const [players, setPlayers] = useState<Player[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [teams, setTeams] = useState<Team[]>([]);
    const [teamId, setTeamId] = useState<number | undefined>(
        undefined
    );
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState<Player[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState<string | null>(null);

    const pageSize = 24;
    // Access authentication and favorite players
    const { isAuthenticated } = useAuth();

    const {
        favoritePlayers,
        loading: favoritesLoading,
        error: favoritesError
    } = useFavorites();

    // Track whether the favorites filter is selected
    const [favoritesOnly, setFavoritesOnly] = useState(false);

    useEffect(() => {

        let cancelled = false;

        async function loadTeams() {
            try {
                const data = await getAllTeams();

                if (!cancelled) {
                    setTeams(data);
                }

            } catch (err) {
                console.error("Failed to load teams:", err);
            }
        }

        void loadTeams();

        return () => {
            cancelled = true;
        };

    }, []);

    useEffect(() => {
        let cancelled = false;

        async function loadPlayers() {
            try {
                setLoading(true);
                setError(null);

                const data = await getActivePlayers( page,
                    pageSize,
                    teamId);

                if (!cancelled) {
                    setPlayers(data.content);
                    setTotalPages(data.totalPages);
                    setTotalElements(data.totalElements);

                }
            } catch (err) {
                console.error("Failed to load players:", err);

                if (!cancelled) {
                    setError("Failed to load players");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadPlayers();

        return () => {
            cancelled = true;
        };
    }, [page, teamId]);

    useEffect(() => {

        const name = searchTerm.trim();

        if (name.length < 2) {
            setSearchResults([]);
            setSearchLoading(false);
            setSearchError(null);
            return;
        }

        let cancelled = false;

        setSearchLoading(true);
        setSearchResults([]);
        setSearchError(null);

        async function loadSearchResults() {
            try {
                const data = await searchPlayers(name);

                if (!cancelled) {
                    setSearchResults(data);
                }

            } catch (err) {
                console.error("Failed to search players:", err);

                if (!cancelled) {
                    setSearchError("Failed to search players");
                }

            } finally {
                if (!cancelled) {
                    setSearchLoading(false);
                }
            }
        }

        const timeoutId = setTimeout(() => {
            void loadSearchResults();
        }, 300);

        return () => {
            cancelled = true;
            clearTimeout(timeoutId);
        };

    }, [searchTerm]);

    // Determine the active display mode
    const isFavoritesMode = isAuthenticated && favoritesOnly;

    // Select the appropriate player list
    const displayedPlayers = isFavoritesMode
        ? favoritePlayers.filter(
            player => teamId === undefined || player.teamId === teamId
        )
        : players;
    // Select loading and error states for the current mode
    const displayLoading = isFavoritesMode
        ? favoritesLoading
        : loading;

    const displayError = isFavoritesMode
        ? favoritesError
        : error;

    return (
        <section className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Players
                </h1>
                <p className="mt-2 text-sm text-gray-400">
                    {isFavoritesMode
                        ? displayedPlayers.length
                        : totalElements} players
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">

                <select
                    value={teamId ?? ""}
                    onChange={(e) => {
                        const value = e.target.value;

                        setTeamId(
                            value === "" ? undefined : Number(value)
                        );

                        setPage(0);
                    }}
                    className="rounded-lg border border-gray-700
                   bg-gray-900 px-4 py-2.5
                   text-sm text-white
                   outline-none focus:border-orange-500"
                >
                    <option value="">All Teams</option>

                    {teams.map((team) => (
                        <option
                            key={team.teamId}
                            value={team.teamId}
                        >
                            {team.fullName}
                        </option>
                    ))}
                </select>
                

                <div className="relative w-full sm:w-80">

                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search players..."
                        className="w-full rounded-lg border border-gray-700
                   bg-gray-900 px-4 py-2.5 text-sm text-white
                   placeholder-gray-500 outline-none
                   focus:border-orange-500"
                    />

                    {searchTerm.trim().length >= 2 && (
                        <div className="absolute left-0 right-0 top-full z-50
                        mt-2 overflow-hidden rounded-lg
                        border border-gray-700 bg-gray-900
                        shadow-xl">

                            {searchLoading ? (
                                <p className="p-4 text-sm text-gray-400">
                                    Searching players...
                                </p>
                            ) : searchError ? (
                                <p className="p-4 text-sm text-red-400">
                                    {searchError}
                                </p>
                            ) : searchResults.length === 0 ? (
                                <p className="p-4 text-sm text-gray-400">
                                    No players found.
                                </p>
                            ) : (
                                searchResults.map((player) => (
                                    <Link
                                        key={player.playerId}
                                        to={`/players/${player.playerId}`}
                                        className="flex items-center gap-3
                   border-b border-gray-800
                   px-4 py-3 last:border-b-0
                   transition-colors hover:bg-gray-800"
                                    >
                                        {player.imageUrl ? (
                                            <img
                                                src={player.imageUrl}
                                                alt={`${player.firstName} ${player.lastName}`}
                                                className="h-10 w-10 rounded-full
                                           bg-gray-800 object-cover"
                                            />
                                        ) : (
                                            <div className="h-10 w-10 rounded-full
                                            bg-gray-700" />
                                        )}

                                        <div>
                                            <p className="text-sm font-medium text-white">
                                                {player.firstName} {player.lastName}
                                            </p>

                                            <p className="text-xs text-gray-400">
                                                {player.teamAbbreviation} · {player.position}
                                            </p>
                                        </div>
                                    </Link>
                                ))
                            )}

                        </div>
                    )}
                    
                </div>
                {isAuthenticated && (
                    <button
                        type="button"
                        onClick={() => setFavoritesOnly(prev => !prev)}
                        className={`sm:ml-auto cursor-pointer rounded-lg
                px-4 py-2.5 text-sm font-medium transition-colors ${isFavoritesMode
                                ? "bg-orange-500 text-white"
                                : "bg-gray-800 text-gray-400 hover:text-white"
                            }`}
                    >
                        ★ Favorites
                    </button>
                )}
            </div>
            {displayLoading ? (
                <p className="text-gray-400">Loading players...</p>
            ) : displayError ? (
                <p className="text-red-400">{error}</p>
                ) : displayedPlayers.length === 0 ? (
                <p className="text-gray-400">
                    No players found.
                </p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {displayedPlayers.map((player) => (
                                    <div key={player.playerId} className="relative">

                                        {/* Favorite button in the top-right corner */}
                                        <div className="absolute right-2 top-2 z-10">
                                            <FavoriteButton
                                                type="player"
                                                id={player.playerId}
                                            />
                                        </div>

                                        {/* Navigate to the player detail page */}
                                        <Link
                                            to={`/players/${player.playerId}`}
                                            className="block cursor-pointer"
                                        >
                                            <PlayerCard player={player} />
                                        </Link>

                                    </div>
                                ))}
                </div>
            )}
            {!isFavoritesMode && !loading && !error && totalPages > 0 && (
                <div className="flex items-center justify-center gap-4">

                    <button
                        onClick={() => setPage((prev) => prev - 1)}
                        disabled={page === 0}
                        className="rounded-lg border border-gray-700
                       px-4 py-2 text-gray-300
                       transition hover:border-orange-500
                       hover:text-orange-500
                       disabled:cursor-not-allowed
                       disabled:opacity-30"
                    >
                        Previous
                    </button>

                    <span className="text-sm text-gray-400">
            Page {page + 1} of {totalPages}
        </span>

                    <button
                        onClick={() => setPage((prev) => prev + 1)}
                        disabled={page >= totalPages - 1}
                        className="rounded-lg border border-gray-700
                       px-4 py-2 text-gray-300
                       transition hover:border-orange-500
                       hover:text-orange-500
                       disabled:cursor-not-allowed
                       disabled:opacity-30"
                    >
                        Next
                    </button>

                </div>
            )}



        </section>
    );
}