import { createContext, useState, useCallback } from 'react';
import { rideService } from '../api/rideService';
import { mockRides } from '../data/mockRides';

// 1. Create the context
// Exported so useRide.js can import it (hook lives in a separate file
// to keep this file component-only — required by Vite Fast Refresh).
export const RideContext = createContext(null);

// 2. Provider component
export function RideProvider({ children }) {
    // Search form values (shared between Home and SearchResults)
    const [searchParams, setSearchParams] = useState({
        from: '',
        to: '',
        date: '',
        seats: 1,
    });

    // List of rides from search results
    const [rides, setRides] = useState([]);

    // Loading state while fetching rides
    const [isLoading, setIsLoading] = useState(false);

    // Filter & sort options on SearchResults page
    const [filters, setFilters] = useState({
        maxPrice: 2000,
        sortBy: 'price',   // 'price' | 'time' | 'rating'
        verifiedOnly: false,
    });

    // Currently selected ride (for RideDetails page)
    const [selectedRide, setSelectedRide] = useState(null);

    // Search rides — calls backend or falls back to mock data
    // Wrapped in useCallback so the function reference is stable across renders.
    // This allows SearchResultsPage to safely include it in its useEffect dep array
    // without triggering an infinite re-render loop.
    const searchRides = useCallback(async (params) => {
        setIsLoading(true);
        setSearchParams(params);
        try {
            const res = await rideService.searchRides(params);
            setRides(res.data);
        } catch (_) {
            // Backend not ready yet → use mock data
            const filtered = mockRides.filter(
                (r) =>
                    r.from.toLowerCase().includes(params.from.toLowerCase()) &&
                    r.to.toLowerCase().includes(params.to.toLowerCase())
            );
            setRides(filtered);
        } finally {
            setIsLoading(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // setState dispatchers are stable — no deps needed

    // Apply client-side filters on the rides list
    const filteredRides = rides
        .filter((r) => r.price <= filters.maxPrice)
        .filter((r) => (filters.verifiedOnly ? r.driver.verified : true))
        .sort((a, b) => {
            if (filters.sortBy === 'price') return a.price - b.price;
            if (filters.sortBy === 'rating') return b.driver.rating - a.driver.rating;
            if (filters.sortBy === 'time')
                return new Date(a.departureTime) - new Date(b.departureTime);
            return 0;
        });

    return (
        <RideContext.Provider
            value={{
                searchParams,
                setSearchParams,
                rides: filteredRides,  // always return filtered+sorted list
                isLoading,
                filters,
                setFilters,
                selectedRide,
                setSelectedRide,
                searchRides,
            }}
        >
            {children}
        </RideContext.Provider>
    );
}

// useRide hook has moved to src/hooks/useRide.js
// to satisfy Vite Fast Refresh: one file must only export components OR hooks, not both.
