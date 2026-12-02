import { API_BASE_URL } from "../config/apiConfig";
import { getToken } from "../utils/tokenStorage";
import { notifyUnauthorized } from "../utils/authEvents";

export class ApiError extends Error {

    readonly status: number;

    constructor(status: number, message: string) {

        super(message);

        this.name = "ApiError";
        this.status = status;
    }
}

interface ApiRequestOptions extends RequestInit {

    authenticated?: boolean;
}

export async function apiRequest<T>(
    endpoint: string,
    options: ApiRequestOptions = {}
): Promise<T> {

    const {
        authenticated = false,
        ...requestOptions
    } = options;

    const headers = new Headers(requestOptions.headers);

    const token = authenticated ? getToken() : null;

    if (authenticated) {

        if (!token) {

            notifyUnauthorized();

            throw new ApiError(
                401,
                "Authentication required"
            );
        }

        headers.set(
            "Authorization",
            `Bearer ${token}`
        );
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...requestOptions,
            headers
        }
    );

    const body = await response.text();

    if (!response.ok) {

        // Notify AuthProvider when the current session is invalid.
        if (
            response.status === 401 &&
            authenticated &&
            token === getToken()
        ) {
            notifyUnauthorized();
        }

        throw new ApiError(
            response.status,
            body || `Request failed (${response.status})`
        );
    }

    if (!body.trim()) {
        return null as T;
    }

    const contentType =
        response.headers.get("content-type");

    if (contentType?.includes("application/json")) {

        return JSON.parse(body) as T;
    }

    return body as T;
}