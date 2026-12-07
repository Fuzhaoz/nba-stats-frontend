import { NavLink, Link } from "react-router-dom";
import { Activity } from "lucide-react";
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
    const {
        loading,
        isAuthenticated
    } = useAuth();

    return (
        <header className="border-b border-slate-800 bg-slate-950">

            <nav className="mx-auto flex max-w-7xl flex-wrap
                            items-center justify-between
                            gap-4 px-4 py-4 sm:px-6 sm:py-5">

                {/* Brand */}
                <NavLink to="/" className="flex items-center gap-2">

                    <Activity
                        size={28}
                        className="text-orange-500"
                    />

                    <span className="text-2xl font-black
                                     tracking-tight text-white">
                        COURTSIDE.
                    </span>

                </NavLink>

                {/* Navigation links */}
                <div className="order-last flex w-full flex-wrap
                                items-center gap-4 text-sm
                                sm:gap-6 sm:text-base
                                lg:order-none lg:w-auto">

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

                {/* Authentication section */}
                <div className="flex items-center gap-3">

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
                                className="text-sm font-medium
                                           text-slate-300 transition-colors
                                           hover:text-orange-500"
                            >
                                Log in
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-lg bg-orange-600
                                           px-3 py-2 text-sm font-semibold
                                           text-white transition-colors
                                           hover:bg-orange-500"
                            >
                                Sign up
                            </Link>
                        </>

                    )}

                </div>

            </nav>

        </header>
    );
}