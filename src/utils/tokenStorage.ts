const TOKEN_KEY = "courtside_access_token";

// Retrieve the stored access token.
export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
}

// Store the access token after successful login.
export function setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
}

// Remove the access token when the user logs out.
export function removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
}