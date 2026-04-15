import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FiSearch, FiArrowLeft } from 'react-icons/fi';
import { useRide } from '../../hooks/useRide';
import Sidebar from '../../components/layout/Sidebar';
import RideCard from '../../components/ride/RideCard';
import Loader from '../../components/common/Loader';

export default function SearchResultsPage() {
    const [urlParams] = useSearchParams();
    const navigate = useNavigate();
    const { rides, isLoading, searchRides } = useRide();

    // Extract query params from URL
    const from = urlParams.get('from') || '';
    const to = urlParams.get('to') || '';
    const date = urlParams.get('date') || '';
    const seats = urlParams.get('seats') || 1;

    // Fetch rides when page loads or URL params change
    useEffect(() => {
        searchRides({ from, to, date, seats: Number(seats) });
    }, [from, to, date, seats, searchRides]); // searchRides is stable via useCallback

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ── Top Search Bar ────────────────────────────── */}
            <div className="bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="text-[#708C91] hover:text-[#054752] transition-colors"
                    >
                        <FiArrowLeft size={20} />
                    </button>
                    <div className="flex flex-wrap gap-2 text-sm">
                        <span className="font-semibold text-[#054752]">{from || 'Any'}</span>
                        <span className="text-[#708C91]">→</span>
                        <span className="font-semibold text-[#054752]">{to || 'Any'}</span>
                        {date && (
                            <>
                                <span className="text-[#E0E0E0]">·</span>
                                <span className="text-[#708C91]">{date}</span>
                            </>
                        )}
                        <span className="text-[#E0E0E0]">·</span>
                        <span className="text-[#708C91]">{seats} seat{seats > 1 ? 's' : ''}</span>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="ml-auto flex items-center gap-1.5 text-sm text-[#00AFF5] font-medium hover:underline"
                    >
                        <FiSearch size={14} /> Edit Search
                    </button>
                </div>
            </div>

            {/* ── Main Content ──────────────────────────────── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-6">

                    {/* Sidebar Filters */}
                    <Sidebar />

                    {/* Results List */}
                    <div className="flex-1">
                        {/* Result count header */}
                        <div className="flex items-center justify-between mb-5">
                            <h1 className="text-lg font-semibold text-[#054752]">
                                {isLoading ? 'Searching...' : `${rides.length} ride${rides.length !== 1 ? 's' : ''} found`}
                            </h1>
                        </div>

                        {/* Loading */}
                        {isLoading && <Loader />}

                        {/* No results */}
                        {!isLoading && rides.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="text-6xl mb-4">🚗</div>
                                <h2 className="text-xl font-semibold text-[#054752] mb-2">No rides found</h2>
                                <p className="text-[#708C91] mb-6 max-w-sm">
                                    No rides match your search. Try different dates or relax your filters.
                                </p>
                                <button
                                    onClick={() => navigate('/')}
                                    className="bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                                >
                                    Back to Search
                                </button>
                            </div>
                        )}

                        {/* Ride cards */}
                        {!isLoading && rides.length > 0 && (
                            <div className="flex flex-col gap-3">
                                {rides.map((ride) => (
                                    <RideCard key={ride.id} ride={ride} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
