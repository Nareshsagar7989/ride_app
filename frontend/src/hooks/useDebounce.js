import { useState, useEffect } from 'react';

/**
 * useDebounce — delays updating a value until the user stops typing.
 *
 * Why this matters:
 * Without debounce, every keystroke triggers a re-render or API call.
 * With a 300ms debounce, we wait until typing pauses before reacting.
 *
 * Usage:
 *   const debouncedSearch = useDebounce(searchText, 300);
 *   useEffect(() => { fetchResults(debouncedSearch); }, [debouncedSearch]);
 *
 * @param {any} value    — the live value to debounce
 * @param {number} delay — milliseconds to wait (default 300ms)
 * @returns {any}        — the debounced (delayed) value
 */
export function useDebounce(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup: cancel the timer if value changes before delay expires
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}
