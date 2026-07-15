import { Navigate, useLocation } from 'react-router';
import { useUser } from './useUser';
import { getToken } from './token';
import type { ReactNode } from 'react';

export function ProtectedRoute({ children }: { children: ReactNode }) {
    const location = useLocation();
    const hasToken = getToken() !== null;
    const { data: user, isLoading, isError } = useUser();

    // No token at all — straight to login, no need to check anything.
    if (!hasToken) {
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    // Token exists, still verifying it against the server.
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-text-secondary">Loading…</p>
            </div>
        );
    }

    // Token was rejected (expired/invalid) or user fetch failed.
    if (isError || !user) {
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    // Authenticated — render the protected content.
    return <>{children}</>;
}