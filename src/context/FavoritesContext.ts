import { createContext } from "react";

import type { Team } from "../api/teamApi";
import type { Player } from "../types/player";

// Define the shared favorites state and actions
export interface FavoritesContextType {

    favoriteTeams: Team[];
    favoritePlayers: Player[];

    loading: boolean;
    updating: boolean;
    error: string | null;

    isFavoriteTeam: (teamId: number) => boolean;
    isFavoritePlayer: (playerId: number) => boolean;

    toggleFavoriteTeam: (teamId: number) => Promise<void>;
    toggleFavoritePlayer: (playerId: number) => Promise<void>;
}

// Create the shared favorites context
export const FavoritesContext =
    createContext<FavoritesContextType | undefined>(undefined);