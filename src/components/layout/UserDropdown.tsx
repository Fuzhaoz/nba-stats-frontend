import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ChevronDown,
    UserRound,
    Star,
    Trophy,
    LogOut
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

export default function UserDropdown() {

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    // Track whether the dropdown is open
    const [isOpen, setIsOpen] = useState(false);

    // Reference the dropdown container
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close the dropdown when clicking outside or pressing Escape
    useEffect(() => {

        if (!isOpen) {
            return;
        }

        function handleClickOutside(event: MouseEvent) {

            if (
                dropdownRef.current &&
                event.target instanceof Node &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {

            if (event.key === "Escape") {
                setIsOpen(false);
            }
        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        // Remove event listeners when the dropdown closes
        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };

    }, [isOpen]);

    // Do not render the dropdown for guests
    if (!user) {
        return null;
    }

    // Generate an avatar initial from the username
    const avatarInitial =
        user.username.trim().charAt(0).toUpperCase() || "U";

    // Clear authentication and redirect to the homepage
    function handleLogout() {

        setIsOpen(false);

        logout();

        navigate("/", { replace: true });
    }

    return (
        <div
            ref={dropdownRef}
            className="relative"
        >

            {/* Dropdown trigger */}
            <button
                type="button"
                onClick={() => setIsOpen(previous => !previous)}
                aria-expanded={isOpen}
                aria-controls="user-dropdown-panel"
                className="flex items-center gap-3
                           rounded-xl px-2 py-2
                           transition-colors
                           hover:bg-slate-800"
            >

                {/* Avatar */}
                <div className="flex h-10 w-10 shrink-0
                                items-center justify-center
                                rounded-full bg-orange-600
                                text-lg font-bold text-white">
                    {avatarInitial}
                </div>

                {/* Username */}
                <span className="hidden max-w-32 truncate
                                 text-sm font-semibold
                                 text-white sm:block">
                    {user.username}
                </span>

                <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-transform
                        ${isOpen ? "rotate-180" : ""}`}
                />

            </button>

            {/* Dropdown panel */}
            {isOpen && (

                <div
                    id="user-dropdown-panel"
                    className="absolute right-0 top-full z-50
                               mt-2 w-64 overflow-hidden
                               rounded-xl border border-slate-700
                               bg-slate-900 shadow-xl"
                >

                    {/* User information */}
                    <div className="border-b border-slate-800
                                    px-4 py-4">

                        <p className="truncate font-semibold
                                      text-white">
                            {user.username}
                        </p>

                        <p className="mt-1 truncate text-sm
                                      text-slate-400">
                            {user.email}
                        </p>

                    </div>

                    {/* Navigation links */}
                    <div className="space-y-1 p-2">

                        <Link
                            to="/profile"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3
                                       rounded-lg px-3 py-3
                                       text-sm text-slate-300
                                       transition-colors
                                       hover:bg-slate-800
                                       hover:text-white"
                        >
                            <UserRound size={18} />
                            My Profile
                        </Link>

                        <Link
                            to="/profile#favorites"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3
                                       rounded-lg px-3 py-3
                                       text-sm text-slate-300
                                       transition-colors
                                       hover:bg-slate-800
                                       hover:text-white"
                        >
                            <Star size={18} />
                            My Favorites
                        </Link>

                        <Link
                            to="/my-predictions"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3
                                       rounded-lg px-3 py-3
                                       text-sm text-slate-300
                                       transition-colors
                                       hover:bg-slate-800
                                       hover:text-white"
                        >
                            <Trophy size={18} />
                            My Predictions
                        </Link>

                    </div>

                    {/* Logout */}
                    <div className="border-t border-slate-800 p-2">

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="flex w-full items-center
                                       gap-3 rounded-lg px-3 py-3
                                       text-sm text-red-400
                                       transition-colors
                                       hover:bg-red-500/10"
                        >
                            <LogOut size={18} />
                            Log out
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}