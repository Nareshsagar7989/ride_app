import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { rideService } from '../../api/rideService';
import { mockRides } from '../../data/mockRides';
import { formatDate } from '../../utils/formatDate';
import Loader from '../../components/common/Loader';

export default function MyRidesPage() {
    const navigate = useNavigate();
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState('upcoming'); // 'upcoming' | 'past'

    useEffect(() => {
        const fetchMyRides = async () => {
            try {
                const res = await rideService.getMyRides();
                setRides(res.data);
            } catch {
                setRides(mockRides.slice(0, 3)); // fallback to mock
            } finally {
                setLoading(false);
            }
        };
        fetchMyRides();
    }, []);

    // Split by date (mock: all upcoming)
    const now = new Date();
    const upcoming = rides.filter(r => new Date(r.departureTime) >= now);
    const past = rides.filter(r => new Date(r.departureTime) < now);
    const displayed = tab === 'upcoming' ? upcoming : past;

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-2xl mx-auto px-4">
                <h1 className="text-2xl font-bold text-[#054752] mb-2">My Rides</h1>
                <p className="text-[#708C91] text-sm mb-6">All your upcoming and past rides</p>

                {/* Tabs */}
                <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
                    {['upcoming', 'past'].map((t) => (
                        <button key={t} onClick={() => setTab(t)}
                            className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-colors
                ${tab === t ? 'bg-white text-[#054752] shadow-sm' : 'text-[#708C91] hover:text-[#054752]'}`}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {loading && <Loader />}

                {!loading && displayed.length === 0 && (
                    <div className="flex flex-col items-center py-20 text-center">
                        <div className="text-5xl mb-4">{tab === 'upcoming' ? '🗓️' : '📋'}</div>
                        <h2 className="text-lg font-semibold text-[#054752] mb-2">
                            No {tab} rides
                        </h2>
                        <p className="text-[#708C91] text-sm mb-6">
                            {tab === 'upcoming' ? 'Book or offer a ride to get started!' : 'Your completed rides will appear here.'}
                        </p>
                        <button onClick={() => navigate('/search')}
                            className="bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
                            Find a Ride
                        </button>
                    </div>
                )}

                {!loading && displayed.length > 0 && (
                    <div className="flex flex-col gap-3">
                        {displayed.map((ride) => (
                            <div key={ride.id} onClick={() => navigate(`/ride/${ride.id}`)}
                                className="bg-white rounded-2xl border border-gray-100 p-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 font-semibold text-[#054752]">
                                        <span>{ride.from}</span>
                                        <FiArrowRight className="text-[#00AFF5]" />
                                        <span>{ride.to}</span>
                                    </div>
                                    <span className="text-[#00AFF5] font-bold">₹{ride.price}</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-[#708C91] mt-2">
                                    <FiClock size={13} />
                                    <span>{formatDate(ride.departureTime)}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-3">
                                    <img src={ride.driver.avatar} alt={ride.driver.name}
                                        className="w-7 h-7 rounded-full object-cover" />
                                    <span className="text-xs text-[#708C91]">with {ride.driver.name}</span>
                                    <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium
                    ${tab === 'upcoming' ? 'bg-[#E6F7FF] text-[#00AFF5]' : 'bg-gray-100 text-[#708C91]'}`}>
                                        {tab === 'upcoming' ? 'Upcoming' : 'Completed'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
