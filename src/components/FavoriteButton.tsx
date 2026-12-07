import { useFavorites } from "../hooks/useFavorites";
import { Star } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface FavoriteButtonProps {
    type: "team" | "player";
    id: number;
}

export function FavoriteButton({
    type,
    id
}: FavoriteButtonProps) {
    // Access authentication and navigation
    const { isAuthenticated, loading: authLoading } = useAuth();

    const navigate = useNavigate();

    const {
        isFavoriteTeam,
        isFavoritePlayer,
        toggleFavoriteTeam,
        toggleFavoritePlayer,
        loading,
        updating,
        error
    } = useFavorites();

    // Handle favorite button clicks
    async function handleClick() {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }
        try {
            if (type === "team") {
                await toggleFavoriteTeam(id);
            } else {
                await toggleFavoritePlayer(id);
            }
        } catch (error) {
            console.error("Failed to update favorite", error);
        }
    }
    // Determine the current favorite status
    const isFavorite =
        type === "team"
            ? isFavoriteTeam(id)
            : isFavoritePlayer(id);

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={
                authLoading ||
                (isAuthenticated &&
                    (loading || updating || error !== null))
            }
            aria-pressed={isAuthenticated && isFavorite}
            aria-label={
                isAuthenticated && isFavorite
                    ? "Remove from favorites"
                    : "Add to favorites"
            }
            className={`inline-flex items-center justify-center
            rounded-full p-2 transition-colors
            disabled:cursor-not-allowed disabled:opacity-50
            ${isAuthenticated && isFavorite
                    ? "text-orange-500 hover:text-orange-400"
                    : "text-slate-400 hover:text-orange-500"
                }`}
        >
            <Star
                size={22}
                fill={
                    isAuthenticated && isFavorite
                        ? "currentColor"
                        : "none"
                }
            />
        </button>
    );
}