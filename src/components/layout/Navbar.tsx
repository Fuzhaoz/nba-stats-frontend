import { NavLink, Link, useNavigate } from "react-router-dom";
import { Activity, UserRound, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const navigation = [
    { label: "Home", path: "/" },
    { label: "Games", path: "/games" },
    { label: "Standings", path: "/standings" },
    { label: "Teams", path: "/teams" },
    { label: "Players", path: "/players" },
    { label: "Prediction Challenge", path: "/leaderboard" },
];

export default function Navbar() {

    const navigate = useNavigate();

    const {
        user,
        loading,
        isAuthenticated,
        logout
    } = useAuth();

    // Clear the current session and redirect to the homepage.
    function handleLogout() {

        logout();

        navigate("/", { replace: true });
    }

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
                    {/* Display personal navigation for authenticated users */}
                    {isAuthenticated && (
                        <NavLink
                            to="/my-predictions"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-semibold text-orange-400"
                                    : "text-slate-400 transition hover:text-white"
                            }
                        >
                            My Predictions
                        </NavLink>
                    )}
                </div>

                {/* Authentication section */}
                <div className="flex items-center gap-3">

                    {loading ? (

                        <span className="text-sm text-slate-500">
                            Loading...
                        </span>

                    ) : isAuthenticated && user ? (

                        <>
                            <div className="flex items-center
                                            gap-2 text-white">

                                <UserRound
                                    size={20}
                                    className="text-orange-500"
                                />

                                <span className="max-w-28 truncate
                                                 text-sm font-medium
                                                 sm:max-w-40">
                                    {user.username}
                                </span>

                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex items-center gap-2
                                           rounded-lg border border-slate-700
                                           px-3 py-2 text-sm text-slate-400
                                           transition-colors
                                           hover:border-orange-500
                                           hover:text-orange-500"
                            >

                                <LogOut size={16} />

                                <span>Log out</span>

                            </button>
                        </>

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