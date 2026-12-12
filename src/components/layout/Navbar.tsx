import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Activity, Menu, X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import UserDropdown from "./UserDropdown";

const navigation = [
    { label: "Home", path: "/" },
    { label: "Games", path: "/games" },
    { label: "Standings", path: "/standings" },
    { label: "Teams", path: "/teams" },
    { label: "Players", path: "/players" },
    { label: "Prediction Challenge", path: "/leaderboard" },
];

export default function Navbar() {

    // Access the current authentication state
    const { loading, isAuthenticated } = useAuth();

    // Control the mobile navigation menu
    const [menuOpen, setMenuOpen] = useState(false);

    // Close the mobile menu after navigation
    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <header className="border-b border-slate-800 bg-slate-950">

            <nav className="mx-auto flex max-w-7xl flex-wrap
                            items-center justify-between
                            gap-3 px-4 py-3 lg:gap-4
                            sm:px-6 lg:py-5">

                {/* Brand */}
                <NavLink
                    to="/"
                    onClick={closeMenu}
                    className="flex items-center gap-2"
                >
                    <Activity
                        size={28}
                        className="text-orange-500"
                    />

                    <span className="text-xl font-black
                                     tracking-tight text-white
                                     sm:text-2xl">
                        COURTSIDE.
                    </span>
                </NavLink>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-6
                                text-base lg:flex">

                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                isActive
                                    ? "font-semibold text-orange-400"
                                    : "text-slate-400 transition hover:text-white"
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                </div>

                {/* Authentication and mobile menu button */}
                <div className="flex items-center gap-2 lg:gap-3">

                    {loading ? (

                        <span className="text-sm text-slate-500">
                            Loading...
                        </span>

                    ) : isAuthenticated ? (

                        <UserDropdown />

                    ) : (

                        <>
                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="text-sm font-medium
                                           text-slate-300
                                           hover:text-orange-500"
                            >
                                Log in
                            </Link>

                            <Link
                                to="/register"
                                className="hidden rounded-lg
                                           bg-orange-600 px-3 py-2
                                           text-sm font-semibold
                                           text-white hover:bg-orange-500
                                           lg:block"
                            >
                                Sign up
                            </Link>
                        </>

                    )}

                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        className="flex h-11 w-11 items-center
                                   justify-center rounded-lg
                                   text-slate-300 hover:bg-slate-800
                                   lg:hidden"
                    >
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                </div>

                {/* Mobile navigation */}
                {menuOpen && (
                    <div
                        id="mobile-navigation"
                        className="w-full space-y-1 border-t
                                   border-slate-800 pt-3 lg:hidden"
                    >

                        {navigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `block rounded-lg px-3 py-3 text-sm ${isActive
                                        ? "bg-orange-500/10 font-semibold text-orange-400"
                                        : "text-slate-300 hover:bg-slate-800"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}

                        {!loading && !isAuthenticated && (
                            <Link
                                to="/register"
                                onClick={closeMenu}
                                className="mt-3 block rounded-lg
                                           bg-orange-600 px-3 py-3
                                           text-center text-sm
                                           font-semibold text-white"
                            >
                                Sign up
                            </Link>
                        )}

                    </div>
                )}

            </nav>

        </header>
    );
}