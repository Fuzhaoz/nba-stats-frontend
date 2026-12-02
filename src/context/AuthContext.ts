import { createContext } from "react";

import type {
    UserProfile,
    LoginRequest
} from "../types/auth";

export interface AuthContextType {
    user: UserProfile | null;
    loading: boolean;
    isAuthenticated: boolean;
    login: (request: LoginRequest) => Promise<void>;
    logout: () => void;
}

export const AuthContext =
    createContext<AuthContextType | undefined>(undefined);