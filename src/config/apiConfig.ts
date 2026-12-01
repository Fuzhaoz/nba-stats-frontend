const baseUrl = import.meta.env.VITE_API_BASE_URL;

// Ensure the API base URL is configured.
if (!baseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured");
}

// Remove trailing slashes to prevent malformed API URLs.
export const API_BASE_URL: string = baseUrl.replace(/\/+$/, "");