import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';

// ProtectedRoute.jsx
// Wraps private pages — if not logged in, redirects to /login
// Passes `from` state so LoginPage can redirect back to the intended page after login.
// Usage in AppRoutes.jsx:
//   <Route element={<ProtectedRoute />}>
//     <Route path="/profile" element={<ProfilePage />} />
//   </Route>

export default function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // Still checking localStorage → show spinner
    if (loading) return <Loader fullScreen />;

    // Not logged in → redirect to login, preserve the attempted URL in state.
    // LoginPage reads: location.state?.from?.pathname to redirect back after login.
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Logged in → render the child page
    return <Outlet />;
}

