import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

// Access the shared favorites context
export function useFavorites() {

    const context = useContext(FavoritesContext);

    // Ensure the hook is used inside FavoritesProvider
    if (context === undefined) {
        throw new Error(
            "useFavorites must be used within FavoritesProvider"
        );
    }

    return context;
}