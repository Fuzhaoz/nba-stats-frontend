export interface RegisterRequest {
    email: string;
    username: string;
    password: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
}

export type UserRole = "USER" | "ADMIN";

export interface UserProfile {
    id: number;
    email: string;
    username: string;
    role: UserRole;
}