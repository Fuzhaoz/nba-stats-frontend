import { apiRequest } from "./apiClient";

import type {
    RegisterRequest,
    LoginRequest,
    AuthResponse,
    UserProfile
} from "../types/auth";

// Register a new user.
export async function register(
    request: RegisterRequest
): Promise<string> {

    return apiRequest<string>("/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request)
    });
}

// Authenticate a user and retrieve an access token.
export async function login(
    request: LoginRequest
): Promise<AuthResponse> {

    return apiRequest<AuthResponse>("/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request)
    });
}

// Retrieve the authenticated user's profile.
export async function getMyProfile(): Promise<UserProfile> {

    return apiRequest<UserProfile>("/api/users/me", {
        authenticated: true
    });
}