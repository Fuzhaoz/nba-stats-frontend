import { useState } from "react";
import type { FormEvent } from "react";
import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { ApiError } from "../api/apiClient";

export default function LoginPage() {

    const navigate = useNavigate();
    const location = useLocation();

    const { login } = useAuth();

    // Form state.
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Request state.
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Check whether the user has just registered.
    const registered =
        location.state?.registered === true;

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (loading) return;

        setError(null);

        try {

            setLoading(true);

            // Authenticate through AuthProvider.
            await login({
                email: email.trim(),
                password
            });

            // Redirect to the homepage.
            navigate("/", {
                replace: true
            });

        } catch (err) {

            if (
                err instanceof ApiError &&
                err.status === 401
            ) {
                setError("Invalid email or password.");
            } else {
                setError("Login failed. Please try again.");
            }

        } finally {

            setLoading(false);
        }
    }

    const inputClassName =
        "w-full rounded-lg border border-gray-700 " +
        "bg-gray-950 px-4 py-3 text-white " +
        "placeholder-gray-500 outline-none " +
        "focus:border-orange-500 transition-colors " +
        "disabled:opacity-50";

    return (
        <section className="mx-auto w-full max-w-md py-4 sm:py-8">

            <div className="mb-8 text-center">

                <h1 className="text-2xl sm:text-3xl font-bold text-orange-500">
                    COURTSIDE
                </h1>

                <h2 className="mt-4 text-2xl font-semibold">
                    Welcome back
                </h2>

                <p className="mt-2 text-gray-400">
                    Log in to your account
                </p>

            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-5 rounded-2xl
                           border border-gray-800 bg-gray-900
                           p-4 sm:p-6"
            >

                {/* Registration success message */}
                {registered && (
                    <p
                        role="status"
                        className="rounded-lg bg-green-950/50
                                   p-3 text-sm text-green-400"
                    >
                        Registration successful. Please log in.
                    </p>
                )}

                {/* Email */}
                <div>

                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium"
                    >
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                        disabled={loading}
                        className={inputClassName}
                    />

                </div>

                {/* Password */}
                <div>

                    <label
                        htmlFor="password"
                        className="mb-2 block text-sm font-medium"
                    >
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        disabled={loading}
                        className={inputClassName}
                    />

                </div>

                {/* API error */}
                {error && (
                    <p
                        role="alert"
                        className="rounded-lg bg-red-950/50
                                   p-3 text-sm text-red-400"
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-orange-600
                               px-4 py-3 font-semibold text-white
                               transition-colors hover:bg-orange-500
                               disabled:cursor-not-allowed
                               disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Log in"}
                </button>

                <p className="text-center text-sm text-gray-400">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="font-medium text-orange-500
                                   hover:text-orange-400"
                    >
                        Sign up
                    </Link>

                </p>

            </form>

        </section>
    );
}