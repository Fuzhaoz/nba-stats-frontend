import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function ProtectedRoute() {

    const { loading, isAuthenticated } = useAuth();

    // Wait until the authentication state is restored.
    if (loading) {
        return (
            <div className="py-10 text-center text-slate-400">
                Loading...
            </div>
        );
    }

    // Redirect unauthenticated users to the login page.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Render the protected child route.
    return <Outlet />;
}