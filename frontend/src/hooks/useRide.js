import { useContext } from 'react';
import { RideContext } from '../context/RideContext';

// useRide lives in its own file (not in RideContext.jsx) because Vite Fast Refresh
// requires a file to export ONLY React components OR only non-component values — not both.
// Mixing RideProvider (component) and useRide (hook) in one file breaks HMR.

export const useRide = () => {
    const context = useContext(RideContext);
    if (!context) {
        throw new Error('useRide must be used inside <RideProvider>');
    }
    return context;
};
