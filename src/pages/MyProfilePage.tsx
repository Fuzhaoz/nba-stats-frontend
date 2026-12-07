import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    UserRound,
    Trophy,
    Star,
    Users,
    ArrowRight
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { useFavorites } from "../hooks/useFavorites";

import {
    getMyPredictionStats,
    getLeaderboard
} from "../api/predictionApi";

import type {
    PredictionStatsResponse
} from "../types/prediction";

import TeamCard from "../components/team/TeamCard";
import PlayerCard from "../components/player/PlayerCard";
import { FavoriteButton } from "../components/FavoriteButton";

export default function MyProfilePage() {

    const { user } = useAuth();

    const location = useLocation();

    // Access shared favorite data
    const {
        favoriteTeams,
        favoritePlayers,
        loading: favoritesLoading,
        error: favoritesError
    } = useFavorites();

    // Personal prediction statistics
    const [stats, setStats] =
        useState<PredictionStatsResponse | null>(null);

    const [rank, setRank] =
        useState<number | null>(null);

    const [statsLoading, setStatsLoading] =
        useState(true);

    const [statsError, setStatsError] =
        useState<string | null>(null);

    const [rankingError, setRankingError] =
        useState(false);

    const userId = user?.id;

    // Load prediction statistics and leaderboard ranking
    useEffect(() => {

        if (userId === undefined) {
            return;
        }

        let cancelled = false;

        async function loadPerformance() {

            setStatsLoading(true);
            setStatsError(null);
            setRankingError(false);
            setStats(null);
            setRank(null);

            try {

                const [statsResult, leaderboardResult] =
                    await Promise.allSettled([
                        getMyPredictionStats(),
                        getLeaderboard()
                    ]);

                if (cancelled) {
                    return;
                }

                // Handle personal prediction statistics
                if (statsResult.status === "fulfilled") {

                    setStats(statsResult.value);

                } else {

                    setStatsError(
                        "Failed to load prediction statistics."
                    );
                }

                // Find the current user's leaderboard ranking
                if (leaderboardResult.status === "fulfilled") {

                    const entry = leaderboardResult.value.find(
                        item => item.userId === userId
                    );

                    setRank(entry?.rank ?? null);

                } else {

                    setRankingError(true);
                }

            } finally {

                if (!cancelled) {
                    setStatsLoading(false);
                }
            }
        }

        void loadPerformance();

        return () => {
            cancelled = true;
        };

    }, [userId]);

    // Scroll to the favorites section from the user dropdown
    useEffect(() => {

        if (location.hash === "#favorites") {

            document
                .getElementById("favorites")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
        }

    }, [location]);

    // Prevent rendering without user information
    if (!user) {
        return null;
    }

    // Generate avatar initial
    const avatarInitial =
        user.username.trim().charAt(0).toUpperCase() || "U";

    // Build prediction summary cards
    const performanceItems = [
        {
            label: "Win Rate",
            value: stats
                ? `${stats.winRate.toFixed(1)}%`
                : "—",
            color: "text-green-400"
        },
        {
            label: "Ranking",
            value: rankingError
                ? "Unavailable"
                : rank !== null
                    ? `#${rank}`
                    : "Unranked",
            color: "text-orange-400"
        },
        {
            label: "Predictions",
            value: stats?.totalPredictions ?? "—",
            color: "text-white"
        },
        {
            label: "Correct Picks",
            value: stats?.wins ?? "—",
            color: "text-white"
        }
    ];

    return (
        <div className="space-y-10">

            {/* Page heading */}
            <div>

                <h1 className="text-3xl font-bold
                               tracking-tight text-white
                               sm:text-4xl">
                    My Profile
                </h1>

                <p className="mt-2 text-slate-400">
                    Manage your personal COURTSIDE experience.
                </p>

            </div>

            {/* User information */}
            <section className="rounded-2xl border
                                border-slate-800
                                bg-slate-900 p-6 sm:p-8">

                <div className="flex flex-col gap-6
                                sm:flex-row sm:items-center">

                    {/* Avatar */}
                    <div className="flex h-24 w-24 shrink-0
                                    items-center justify-center
                                    rounded-full bg-orange-600
                                    text-4xl font-bold text-white">

                        {avatarInitial}

                    </div>

                    {/* User details */}
                    <div className="min-w-0 flex-1">

                        <h2 className="break-words text-2xl
                                       font-bold text-white
                                       sm:text-3xl">

                            {user.username}

                        </h2>

                        <p className="mt-2 break-all text-slate-400">
                            {user.email}
                        </p>

                        <div className="mt-4 inline-flex
                                        items-center gap-2
                                        rounded-full
                                        border border-orange-500/20
                                        bg-orange-500/10
                                        px-3 py-1.5
                                        text-sm font-medium
                                        text-orange-400">

                            <UserRound size={16} />

                            COURTSIDE Member

                        </div>

                    </div>

                </div>

            </section>

            {/* Prediction performance */}
            <section className="space-y-4">

                <div className="flex flex-wrap items-center
                                justify-between gap-3">

                    <h2 className="flex items-center gap-3
                                   text-xl font-bold text-white
                                   sm:text-2xl">

                        <Trophy
                            size={24}
                            className="text-orange-500"
                        />

                        Prediction Performance

                    </h2>

                    <Link
                        to="/my-predictions"
                        className="flex items-center gap-2
                                   text-sm font-medium
                                   text-orange-400
                                   hover:text-orange-300"
                    >
                        View History
                        <ArrowRight size={16} />
                    </Link>

                </div>

                {statsLoading ? (

                    <p className="text-slate-400">
                        Loading prediction performance...
                    </p>

                ) : (

                    <>
                        {statsError && (
                            <p className="text-sm text-red-400">
                                {statsError}
                            </p>
                        )}

                        <div className="grid grid-cols-2
                                        gap-4 lg:grid-cols-4">

                            {performanceItems.map(item => (

                                <div
                                    key={item.label}
                                    className="rounded-xl border
                                               border-slate-800
                                               bg-slate-900
                                               p-5 sm:p-6"
                                >

                                    <p className="text-sm
                                                  text-slate-400">

                                        {item.label}

                                    </p>

                                    <p className={`mt-3 break-words
                                                  text-2xl font-bold
                                                  sm:text-3xl
                                                  ${item.color}`}>

                                        {item.value}

                                    </p>

                                </div>

                            ))}

                        </div>
                    </>

                )}

            </section>

            {/* Favorites section */}
            <div
                id="favorites"
                className="scroll-mt-6 space-y-10"
            >

                {/* Favorite teams */}
                <section className="space-y-4">

                    <div className="flex flex-wrap items-center
                                    justify-between gap-3">

                        <h2 className="flex items-center gap-3
                                       text-xl font-bold text-white
                                       sm:text-2xl">

                            <Star
                                size={24}
                                className="text-orange-500"
                            />

                            Favorite Teams

                            <span className="text-sm font-normal
                                             text-slate-500">

                                ({favoriteTeams.length})

                            </span>

                        </h2>

                        <Link
                            to="/teams"
                            className="flex items-center gap-2
                                       text-sm font-medium
                                       text-orange-400
                                       hover:text-orange-300"
                        >
                            Manage
                            <ArrowRight size={16} />
                        </Link>

                    </div>

                    {favoritesLoading ? (

                        <p className="text-slate-400">
                            Loading favorite teams...
                        </p>

                    ) : favoritesError ? (

                        <p className="text-red-400">
                            {favoritesError}
                        </p>

                    ) : favoriteTeams.length === 0 ? (

                        <div className="rounded-xl border
                                        border-dashed border-slate-700
                                        bg-slate-900/50 p-8
                                        text-center">

                            <Star
                                size={32}
                                className="mx-auto text-slate-500"
                            />

                            <p className="mt-4 font-medium text-white">
                                No favorite teams yet
                            </p>

                            <p className="mt-2 text-sm text-slate-400">
                                Follow your favorite NBA teams
                                to personalize your experience.
                            </p>

                            <Link
                                to="/teams"
                                className="mt-4 inline-block
                                           font-medium text-orange-400
                                           hover:text-orange-300"
                            >
                                Explore Teams
                            </Link>

                        </div>

                    ) : (

                        <div className="grid grid-cols-2 gap-4
                                        sm:grid-cols-3
                                        lg:grid-cols-4
                                        xl:grid-cols-5">

                            {favoriteTeams.map(team => (

                                <TeamCard
                                    key={team.teamId}
                                    team={team}
                                />

                            ))}

                        </div>

                    )}

                </section>

                {/* Favorite players */}
                <section className="space-y-4">

                    <div className="flex flex-wrap items-center
                                    justify-between gap-3">

                        <h2 className="flex items-center gap-3
                                       text-xl font-bold text-white
                                       sm:text-2xl">

                            <Users
                                size={24}
                                className="text-orange-500"
                            />

                            Favorite Players

                            <span className="text-sm font-normal
                                             text-slate-500">

                                ({favoritePlayers.length})

                            </span>

                        </h2>

                        <Link
                            to="/players"
                            className="flex items-center gap-2
                                       text-sm font-medium
                                       text-orange-400
                                       hover:text-orange-300"
                        >
                            Manage
                            <ArrowRight size={16} />
                        </Link>

                    </div>

                    {favoritesLoading ? (

                        <p className="text-slate-400">
                            Loading favorite players...
                        </p>

                    ) : favoritesError ? (

                        <p className="text-red-400">
                            {favoritesError}
                        </p>

                    ) : favoritePlayers.length === 0 ? (

                        <div className="rounded-xl border
                                        border-dashed border-slate-700
                                        bg-slate-900/50 p-8
                                        text-center">

                            <Users
                                size={32}
                                className="mx-auto text-slate-500"
                            />

                            <p className="mt-4 font-medium text-white">
                                No favorite players yet
                            </p>

                            <p className="mt-2 text-sm text-slate-400">
                                Follow your favorite NBA players
                                and access their statistics quickly.
                            </p>

                            <Link
                                to="/players"
                                className="mt-4 inline-block
                                           font-medium text-orange-400
                                           hover:text-orange-300"
                            >
                                Explore Players
                            </Link>

                        </div>

                    ) : (

                        <div className="grid gap-4
                                        sm:grid-cols-2
                                        lg:grid-cols-3
                                        xl:grid-cols-4">

                            {favoritePlayers.map(player => (

                                <div
                                    key={player.playerId}
                                    className="relative"
                                >

                                    {/* Favorite button */}
                                    <div className="absolute
                                                    right-2 top-2 z-10">

                                        <FavoriteButton
                                            type="player"
                                            id={player.playerId}
                                        />

                                    </div>

                                    {/* Player detail navigation */}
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

                </section>

            </div>

        </div>
    );
}