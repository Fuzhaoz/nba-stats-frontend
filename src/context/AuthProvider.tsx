import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import { ApiError } from "../api/apiClient";
import {
    AUTH_UNAUTHORIZED_EVENT
} from "../utils/authEvents";
import {
    login as loginApi,
    getMyProfile
} from "../api/authApi";

import {
    getToken,
    setToken,
    removeToken
} from "../utils/tokenStorage";

import type {
    UserProfile,
    LoginRequest
} from "../types/auth";

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({
                                 children
                             }: AuthProviderProps) {

    const [user, setUser] =
        useState<UserProfile | null>(null);

    const [loading, setLoading] = useState(true);


    // Listen for invalid authentication sessions.
    useEffect(() => {

        function handleUnauthorized() {

            removeToken();

            setUser(null);
        }

        window.addEventListener(
            AUTH_UNAUTHORIZED_EVENT,
            handleUnauthorized
        );

        return () => {

            window.removeEventListener(
                AUTH_UNAUTHORIZED_EVENT,
                handleUnauthorized
            );
        };

    }, []);

    // Restore the authentication state on application startup.
    useEffect(() => {

        let cancelled = false;

        async function restoreSession() {

            try {
                const token = getToken();

                if (!token) {
                    return;
                }

                const profile = await getMyProfile();

                if (!cancelled) {
                    setUser(profile);
                }

            } catch (error) {

                if (!cancelled) {
                    if (
                        error instanceof ApiError &&
                        error.status === 401
                    ) {
                        removeToken();
                    }

                    setUser(null);
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void restoreSession();

        return () => {
            cancelled = true;
        };

    }, []);

    // Authenticate the user and retrieve their profile.
    async function login(
        request: LoginRequest
    ): Promise<void> {

        const response = await loginApi(request);

        setToken(response.token);

        try {
            const profile = await getMyProfile();

            setUser(profile);

        } catch (error) {
            removeToken();
            setUser(null);
            throw error;
        }
    }

    // Clear the local authentication state.
    function logout(): void {
        removeToken();
        setUser(null);
    }

    const isAuthenticated = user !== null;

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}