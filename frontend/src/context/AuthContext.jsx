import { createContext, useState, useEffect } from 'react';
import { authService } from '../api/authService';

// Exported so useAuth.js (src/hooks/) can import it.
// The hook is kept separate to satisfy Vite Fast Refresh:
// a file must export only React components OR only hooks — not both.
export const AuthContext = createContext(null);

// 2. Provider component — wraps the entire app in App.jsx
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);  // logged-in user object
    const [loading, setLoading] = useState(true);  // true while checking localStorage

    // On app load → check if user was previously logged in
    useEffect(() => {
        const storedUser = localStorage.getItem('talkngo_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    // Call this after successful login/signup API response
    const login = (userData, token) => {
        localStorage.setItem('talkngo_token', token);
        localStorage.setItem('talkngo_user', JSON.stringify(userData));
        setUser(userData);
    };

    // Call this on logout button click
    const logout = async () => {
        try {
            await authService.logout(); // tell backend to invalidate token
        } catch (_) {
            // ignore error — still logout on frontend
        } finally {
            localStorage.removeItem('talkngo_token');
            localStorage.removeItem('talkngo_user');
            setUser(null);
        }
    };

    // Update user info (e.g. after editing profile)
    const updateUser = (updatedData) => {
        const merged = { ...user, ...updatedData };
        localStorage.setItem('talkngo_user', JSON.stringify(merged));
        setUser(merged);
    };

    return (
        <AuthContext.Provider
            value={{
                user,              // { id, name, email, avatar, ... }
                loading,           // true while hydrating from localStorage
                isAuthenticated: !!user,  // boolean — use this in ProtectedRoute
                login,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// useAuth hook has moved to src/hooks/useAuth.js
