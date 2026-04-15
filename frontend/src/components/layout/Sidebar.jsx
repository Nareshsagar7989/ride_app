import { useRide } from '../../hooks/useRide';

// Sidebar.jsx — Filter & sort panel used on the SearchResults page

export default function Sidebar() {
    const { filters, setFilters } = useRide();

    const handleChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm sticky top-20">
                <h3 className="text-base font-semibold text-[#054752] mb-5">Filters</h3>

                {/* ── Max Price ───────────────────────────────── */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-[#054752]">Max Price</label>
                        <span className="text-sm font-bold text-[#00AFF5]">₹{filters.maxPrice}</span>
                    </div>
                    <input
                        type="range"
                        min={100}
                        max={2000}
                        step={50}
                        value={filters.maxPrice}
                        onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
                        className="w-full accent-[#00AFF5] cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-[#708C91] mt-1">
                        <span>₹100</span>
                        <span>₹2000</span>
                    </div>
                </div>

                {/* ── Sort By ─────────────────────────────────── */}
                <div className="mb-6">
                    <label className="text-sm font-medium text-[#054752] block mb-2">Sort By</label>
                    <div className="flex flex-col gap-2">
                        {[
                            { value: 'price', label: '💰 Lowest Price' },
                            { value: 'rating', label: '⭐ Highest Rated' },
                            { value: 'time', label: '🕐 Earliest Departure' },
                        ].map((opt) => (
                            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="sortBy"
                                    value={opt.value}
                                    checked={filters.sortBy === opt.value}
                                    onChange={() => handleChange('sortBy', opt.value)}
                                    className="accent-[#00AFF5]"
                                />
                                <span className="text-sm text-[#054752]">{opt.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* ── Verified Drivers Only ───────────────────── */}
                <div className="mb-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={filters.verifiedOnly}
                            onChange={(e) => handleChange('verifiedOnly', e.target.checked)}
                            className="w-4 h-4 accent-[#00AFF5]"
                        />
                        <span className="text-sm font-medium text-[#054752]">Verified drivers only</span>
                    </label>
                </div>

                {/* ── Reset Filters ───────────────────────────── */}
                <button
                    onClick={() =>
                        setFilters({ maxPrice: 2000, sortBy: 'price', verifiedOnly: false })
                    }
                    className="w-full py-2 text-sm text-[#708C91] hover:text-[#00AFF5] border border-gray-200 rounded-xl hover:border-[#00AFF5] transition-colors"
                >
                    Reset Filters
                </button>
            </div>
        </aside>
    );
}
