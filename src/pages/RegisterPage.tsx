import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/authApi";
import { ApiError } from "../api/apiClient";

export default function RegisterPage() {

    const navigate = useNavigate();

    // Form state.
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Request state.
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Track whether the user has left each input.
    const [usernameTouched, setUsernameTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);
    const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

    // Derived validation state.
    const usernameInvalid =
        usernameTouched &&
        (username.trim().length < 3 ||
            username.trim().length > 30);

    const passwordInvalid =
        passwordTouched && password.length < 8;

    const confirmPasswordInvalid =
        confirmPasswordTouched &&
        (confirmPassword.length === 0 ||
            password !== confirmPassword);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (loading) return;

        setError(null);

        // Mark fields as touched when submitting.
        setUsernameTouched(true);
        setPasswordTouched(true);
        setConfirmPasswordTouched(true);

        // Validate username.
        if (
            username.trim().length < 3 ||
            username.trim().length > 30
        ) {
            return;
        }

        // Validate password length.
        if (password.length < 8) {
            return;
        }

        // Ensure both passwords match.
        if (password !== confirmPassword) {
            return;
        }

        try {

            setLoading(true);

            await register({
                username: username.trim(),
                email: email.trim(),
                password
            });

            // Redirect to login after successful registration.
            navigate("/login", {
                replace: true,
                state: { registered: true }
            });

        } catch (err) {

            if (err instanceof ApiError && err.status === 409) {
                setError(err.message);
            } else if (
                err instanceof ApiError && err.status === 400
            ) {
                setError("Please check your registration details.");
            } else {
                setError("Registration failed. Please try again.");
            }

        } finally {

            setLoading(false);
        }
    }

    // Shared input styles.
    const inputClassName =
        "w-full rounded-lg border " +
        "bg-gray-950 px-4 py-3 text-white " +
        "placeholder-gray-500 outline-none " +
        "transition-colors disabled:opacity-50";

    const normalInputClassName =
        "border-gray-700 focus:border-orange-500";

    const invalidInputClassName =
        "border-red-500 focus:border-red-500";

    return (
        <section className="mx-auto max-w-md py-8">

            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-orange-500">
                    COURTSIDE
                </h1>

                <h2 className="mt-4 text-2xl font-semibold">
                    Create your account
                </h2>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border
                           border-gray-800 bg-gray-900 p-6"
            >

                {/* Username */}
                <div>
                    <label
                        htmlFor="username"
                        className="mb-2 block text-sm font-medium"
                    >
                        Username
                    </label>

                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onBlur={() => setUsernameTouched(true)}
                        placeholder="Enter your username"
                        autoComplete="username"
                        minLength={3}
                        maxLength={30}
                        required
                        disabled={loading}
                        aria-invalid={usernameInvalid}
                        aria-describedby={
                            usernameInvalid ? "username-error" : undefined
                        }
                        className={`${inputClassName} ${
                            usernameInvalid
                                ? invalidInputClassName
                                : normalInputClassName
                        }`}
                    />

                    {usernameInvalid && (
                        <p
                            id="username-error"
                            className="mt-1 text-sm text-red-400"
                        >
                            Username must be between 3 and 30 characters.
                        </p>
                    )}
                </div>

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
                        className={`${inputClassName} ${normalInputClassName}`}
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
                        onBlur={() => setPasswordTouched(true)}
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                        minLength={8}
                        required
                        disabled={loading}
                        aria-invalid={passwordInvalid}
                        aria-describedby={
                            passwordInvalid ? "password-error" : undefined
                        }
                        className={`${inputClassName} ${
                            passwordInvalid
                                ? invalidInputClassName
                                : normalInputClassName
                        }`}
                    />

                    {passwordInvalid && (
                        <p
                            id="password-error"
                            className="mt-1 text-sm text-red-400"
                        >
                            Password must be at least 8 characters.
                        </p>
                    )}
                </div>

                {/* Confirm password */}
                <div>
                    <label
                        htmlFor="confirmPassword"
                        className="mb-2 block text-sm font-medium"
                    >
                        Confirm Password
                    </label>

                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        onBlur={() => setConfirmPasswordTouched(true)}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                        disabled={loading}
                        aria-invalid={confirmPasswordInvalid}
                        aria-describedby={
                            confirmPasswordInvalid
                                ? "confirm-password-error"
                                : undefined
                        }
                        className={`${inputClassName} ${
                            confirmPasswordInvalid
                                ? invalidInputClassName
                                : normalInputClassName
                        }`}
                    />

                    {confirmPasswordInvalid && (
                        <p
                            id="confirm-password-error"
                            className="mt-1 text-sm text-red-400"
                        >
                            {confirmPassword.length === 0
                                ? "Please confirm your password."
                                : "Passwords do not match."}
                        </p>
                    )}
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
                    {loading ? "Creating account..." : "Create Account"}
                </button>

                <p className="text-center text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-medium text-orange-500
                                   hover:text-orange-400"
                    >
                        Log in
                    </Link>
                </p>

            </form>
        </section>
    );
}