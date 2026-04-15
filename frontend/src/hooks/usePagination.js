import { useState, useMemo } from 'react';

/**
 * usePagination — splits an array of items into pages.
 *
 * Why this matters:
 * Rendering 100+ ride cards at once is bad for performance and UX.
 * Pagination shows a controlled slice and gives users navigation controls.
 *
 * Usage:
 *   const { currentItems, currentPage, totalPages, goToPage, nextPage, prevPage } = usePagination(rides, 10);
 *   // Render: currentItems.map(...)
 *   // Controls: <button onClick={prevPage}>Prev</button>
 *
 * @param {Array}  items        — the full array to paginate
 * @param {number} itemsPerPage — how many items per page (default 10)
 * @returns {Object}
 */
export function usePagination(items = [], itemsPerPage = 10) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));

    // Clamp page if items array shrinks (e.g. after filtering)
    const safePage = Math.min(currentPage, totalPages);

    const currentItems = useMemo(() => {
        const start = (safePage - 1) * itemsPerPage;
        return items.slice(start, start + itemsPerPage);
    }, [items, safePage, itemsPerPage]);

    const goToPage = (page) => {
        const clamped = Math.max(1, Math.min(page, totalPages));
        setCurrentPage(clamped);
    };

    const nextPage = () => goToPage(safePage + 1);
    const prevPage = () => goToPage(safePage - 1);

    // Reset to first page whenever the items array reference changes (new search)
    // This is intentionally NOT in a useEffect to avoid an extra render cycle;
    // the safePage clamp above handles it.

    return {
        currentItems,                     // items for the current page
        currentPage: safePage,            // 1-indexed
        totalPages,
        totalItems: items.length,
        hasNextPage: safePage < totalPages,
        hasPrevPage: safePage > 1,
        goToPage,
        nextPage,
        prevPage,
        // Reset to page 1 — call this after a new search
        resetPage: () => setCurrentPage(1),
    };
}
