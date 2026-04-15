import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from '../components/common/Loader';
import ProtectedRoute from '../components/auth/ProtectedRoute';

// Lazy load all pages for code splitting
const HomePage = lazy(() => import('../pages/Home/HomePage'));
const SearchResultsPage = lazy(() => import('../pages/SearchResults/SearchResultsPage'));
const RideDetailsPage = lazy(() => import('../pages/RideDetails/RideDetailsPage'));
const LoginPage = lazy(() => import('../pages/Auth/LoginPage'));
const SignupPage = lazy(() => import('../pages/Auth/SignUpPage'));
const OfferRidePage = lazy(() => import('../pages/OfferRide/OfferRidePage'));
const ProfilePage = lazy(() => import('../pages/Profile/ProfilePage'));
const MyRidesPage = lazy(() => import('../pages/MyRides/MyRidesPage'));
const NotFoundPage = lazy(() => import('../pages/NotFound/NotFoundPage'));

export default function AppRoutes() {
    return (
        <Suspense fallback={<Loader fullScreen />}>
            <Routes>
                {/* ── Public Routes ─────────────────────────── */}
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchResultsPage />} />
                <Route path="/ride/:id" element={<RideDetailsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* ── Protected Routes (login required) ─────── */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/offer" element={<OfferRidePage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/my-rides" element={<MyRidesPage />} />
                </Route>

                {/* ── 404 Fallback ──────────────────────────── */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
}
