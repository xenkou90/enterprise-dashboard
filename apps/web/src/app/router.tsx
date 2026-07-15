import { Routes, Route } from 'react-router';
import { AppLayout } from '../components/layout';
import { ProtectedRoute } from '../features/auth/ProtectedRoute';
import { DashboardPage } from '../features/dashboard';
import { AnalyticsPage } from '../features/analytics';
import { UsersPage } from '../features/users';
import { SettingsPage } from '../features/settings';
import { LoginPage, RegisterPage } from '../features/auth';

export function AppRoutes() {
    return (
        <Routes>
            <Route
                element={
                    <ProtectedRoute>
                        <AppLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/" element={<DashboardPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route
                    path="*"
                    element={
                        <div>
                            <h1 className="text-2xl font-bold text-text-primary mb-2">404</h1>
                            <p className="text-text-secondary">This page does not exist.</p>
                        </div>
                    }
                />
            </Route>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
        </Routes>
    );
}