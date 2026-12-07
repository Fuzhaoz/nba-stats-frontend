import { useEffect, useRef, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getToken } from "../utils/tokenStorage";
import {
    getFavoriteTeams,
    getFavoritePlayers,
    addFavoriteTeam,
    removeFavoriteTeam,
    addFavoritePlayer,
    removeFavoritePlayer
} from "../api/favoriteApi";
import { FavoritesContext } from "./FavoritesContext";
import type { ReactNode } from "react";

import type { Team } from "../api/teamApi";
import type { Player } from "../types/player";

// Define the provider's props
interface FavoritesProviderProps {
    children: ReactNode;
}

export function FavoritesProvider({
    children
}: FavoritesProviderProps) {

    // Access the current authentication state
    const { user, loading: authLoading } = useAuth();

    const userId = user?.id;

    // Store favorite teams and players
    const [favoriteTeams, setFavoriteTeams] =
        useState<Team[]>([]);

    const [favoritePlayers, setFavoritePlayers] =
        useState<Player[]>([]);

    // Track request status
    const [loading, setLoading] =
        useState<boolean>(true);

    const [error, setError] =
        useState<string | null>(null);

    // Prevent overlapping favorite mutations
    const updatingRef = useRef(false);

    // Track favorite mutation status for the UI
    const [updating, setUpdating] = useState(false);
    // Load favorites when the authentication state changes
    useEffect(() => {

        let cancelled = false;

        async function loadFavorites() {

            // Wait until authentication is resolved
            if (authLoading) {
                return;
            }

            // Clear previous favorite data
            setFavoriteTeams([]);
            setFavoritePlayers([]);
            setError(null);

            // Skip API requests for guests
            if (userId === undefined) {
                setLoading(false);
                return;
            }

            setLoading(true);

            try {

                // Fetch both favorite lists concurrently
                const [teams, players] = await Promise.all([
                    getFavoriteTeams(),
                    getFavoritePlayers()
                ]);

                if (!cancelled) {
                    setFavoriteTeams(teams);
                    setFavoritePlayers(players);
                }

            } catch (error) {

                if (!cancelled) {
                    setError("Failed to load favorites");
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadFavorites();

        // Ignore outdated request results
        return () => {
            cancelled = true;
        };

    }, [userId, authLoading]);

    // Check whether a team is already favorited
    function isFavoriteTeam(teamId: number): boolean {

        return favoriteTeams.some(
            team => team.teamId === teamId
        );
    }

    // Toggle the favorite status of a team
    async function toggleFavoriteTeam(
        teamId: number
    ): Promise<void> {

        // Prevent invalid or overlapping operations
        if (
            authLoading ||
            userId === undefined ||
            loading ||
            error !== null ||
            updatingRef.current
        ) {
            return;
        }
        // Capture the current session token
        const sessionToken = getToken();

        updatingRef.current = true;
        // Notify the UI that an operation is in progress
        setUpdating(true);
        try {

            // Add or remove the favorite team
            if (isFavoriteTeam(teamId)) {

                await removeFavoriteTeam(teamId);

            } else {

                await addFavoriteTeam(teamId);
            }

            // Stop if the authentication session has changed
            if (sessionToken !== getToken()) {
                return;
            }

            // Refresh the favorite team list
            const teams = await getFavoriteTeams();

            // Only update state for the same session
            if (sessionToken === getToken()) {
                setFavoriteTeams(teams);
            }
            

        } catch (error) {

            // Mark favorite data as potentially outdated
            if (sessionToken === getToken()) {
                setError("Failed to synchronize favorites");
            }

            // Propagate the error to the calling component
            throw error;

        } finally {

            // Release the request lock
            updatingRef.current = false;

            // Notify the UI that the operation has finished
            setUpdating(false);
        }
    }
    // Toggle the favorite status of a player
    async function toggleFavoritePlayer(
        playerId: number
    ): Promise<void> {

        // Prevent invalid or overlapping operations
        if (
            authLoading ||
            userId === undefined ||
            loading ||
            error !== null ||
            updatingRef.current
        ) {
            return;
        }

        // Capture the current session token
        const sessionToken = getToken();

        updatingRef.current = true;
        // Notify the UI that an operation is in progress
        setUpdating(true);

        try {

            // Add or remove the favorite player
            if (isFavoritePlayer(playerId)) {
                await removeFavoritePlayer(playerId);
            } else {
                await addFavoritePlayer(playerId);
            }


            // Stop if the authentication session has changed
            if (sessionToken !== getToken()) {
                return;
            }

            // Refresh the favorite team list
            const players = await getFavoritePlayers();

            // Only update state for the same session
            if (sessionToken === getToken()) {
                setFavoritePlayers(players);
            }}

             catch (error) {

                // Mark favorite data as potentially outdated
                if (sessionToken === getToken()) {
                    setError("Failed to synchronize favorites");
                }

                // Propagate the error to the calling component
                throw error;

            }
         finally {

            // Release the request lock
            updatingRef.current = false;

            // Notify the UI that the operation has finished
            setUpdating(false);
        }
    }


    // Check whether a player is already favorited
    function isFavoritePlayer(playerId: number): boolean {

        return favoritePlayers.some(
            player => player.playerId === playerId
        );
    }

    // Share favorite data and operations with child components
    return (
        <FavoritesContext.Provider
            value={{
                favoriteTeams,
                favoritePlayers,
                loading,
                updating,
                error,
                isFavoriteTeam,
                isFavoritePlayer,
                toggleFavoriteTeam,
                toggleFavoritePlayer
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}