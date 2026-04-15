import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// useAuth lives in its own file (not in AuthContext.jsx) because Vite Fast Refresh
// requires a file to export ONLY React components OR only non-component values — not both.
// Mixing AuthProvider (component) and useAuth (hook) in one file breaks HMR.

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used inside <AuthProvider>');
    }
    return context;
};
