import { useRide } from '../../hooks/useRide';

// PriceFilter.jsx — Standalone price range slider component
// Can be used inside Sidebar or anywhere else independently

export default function PriceFilter() {
    const { filters, setFilters } = useRide();

    const handleChange = (e) => {
        setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }));
    };

    const handleReset = () => {
        setFilters((prev) => ({ ...prev, maxPrice: 2000 }));
    };

    // Calculate percentage for the filled track
    const percentage = ((filters.maxPrice - 100) / (2000 - 100)) * 100;

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[#054752]">Price Range</h3>
                {filters.maxPrice < 2000 && (
                    <button
                        onClick={handleReset}
                        className="text-xs text-[#708C91] hover:text-[#00AFF5] transition-colors"
                    >
                        Reset
                    </button>
                )}
            </div>

            {/* Price display */}
            <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-[#708C91] bg-gray-50 px-2 py-1 rounded-lg">₹100</span>
                <span className="text-base font-bold text-[#00AFF5]">Up to ₹{filters.maxPrice}</span>
                <span className="text-xs text-[#708C91] bg-gray-50 px-2 py-1 rounded-lg">₹2000</span>
            </div>

            {/* Slider */}
            <div className="relative">
                {/* Filled track */}
                <div
                    className="absolute top-1/2 -translate-y-1/2 left-0 h-1.5 bg-[#00AFF5] rounded-full pointer-events-none"
                    style={{ width: `${percentage}%` }}
                />
                <input
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={filters.maxPrice}
                    onChange={handleChange}
                    className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#00AFF5]"
                />
            </div>

            {/* Quick preset buttons */}
            <div className="flex gap-2 mt-4 flex-wrap">
                {[300, 500, 800, 1000].map((price) => (
                    <button
                        key={price}
                        onClick={() => setFilters((prev) => ({ ...prev, maxPrice: price }))}
                        className={`px-3 py-1 text-xs rounded-full font-medium border transition-colors
              ${filters.maxPrice === price
                                ? 'bg-[#00AFF5] text-white border-[#00AFF5]'
                                : 'border-gray-200 text-[#708C91] hover:border-[#00AFF5] hover:text-[#00AFF5]'
                            }`}
                    >
                        ₹{price}
                    </button>
                ))}
            </div>
        </div>
    );
}
