import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    FiArrowLeft, FiStar, FiUserCheck, FiMapPin, FiClock,
    FiUsers, FiWind, FiMusic, FiPackage, FiAlertCircle,
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import { rideService } from '../../api/rideService';
import { mockRides } from '../../data/mockRides';
import { formatDate, formatDateShort } from '../../utils/formatDate';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';

export default function RideDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const [ride, setRide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [seats, setSeats] = useState(1);
    const [modalOpen, setModal] = useState(false);
    const [booking, setBooking] = useState(false);

    // Fetch ride by ID
    useEffect(() => {
        const fetchRide = async () => {
            try {
                const res = await rideService.getRideById(id);
                setRide(res.data);
            } catch {
                // fallback to mock data
                const found = mockRides.find((r) => r.id === id);
                setRide(found || null);
            } finally {
                setLoading(false);
            }
        };
        fetchRide();
    }, [id]);

    const handleBookClick = () => {
        if (!isAuthenticated) {
            toast.error('Please log in to book a ride');
            navigate('/login', { state: { from: { pathname: `/ride/${id}` } } });
            return;
        }
        setModal(true);
    };

    const handleConfirmBooking = async () => {
        setBooking(true);
        try {
            await rideService.bookRide(id, seats);
            toast.success('🎉 Ride booked successfully!');
            setModal(false);
            navigate('/my-rides');
        } catch {
            toast.error('Booking failed. Please try again.');
        } finally {
            setBooking(false);
        }
    };

    if (loading) return <Loader fullScreen />;

    if (!ride) return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
            <p className="text-4xl">🚗</p>
            <h2 className="text-xl font-semibold text-[#054752]">Ride not found</h2>
            <button onClick={() => navigate('/search')}
                className="bg-[#00AFF5] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0096D1] transition-colors">
                Back to Search
            </button>
        </div>
    );

    const amenities = [
        { key: 'ac', icon: <FiWind />, label: 'Air Conditioning' },
        { key: 'music', icon: <FiMusic />, label: 'Music' },
        { key: 'luggage', icon: <FiPackage />, label: 'Luggage Space' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">

                {/* Back button */}
                <button onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-[#708C91] hover:text-[#054752] mb-6 transition-colors">
                    <FiArrowLeft /> Back to results
                </button>

                {/* ── Route Card ──────────────────────────────────────── */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-3 text-xl font-bold text-[#054752]">
                                <span>{ride.from}</span>
                                <span className="text-[#00AFF5] text-2xl">→</span>
                                <span>{ride.to}</span>
                            </div>
                            <p className="text-[#708C91] text-sm mt-1 flex items-center gap-1">
                                <FiClock size={14} /> {formatDate(ride.departureTime)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-bold text-[#00AFF5]">₹{ride.price}</p>
                            <p className="text-xs text-[#708C91]">per seat</p>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="flex items-center gap-3 mt-6">
                        <div className="flex flex-col items-center">
                            <div className="w-3 h-3 rounded-full bg-[#00AFF5]" />
                            <div className="w-px h-10 bg-gray-200 my-1" />
                            <div className="w-3 h-3 rounded-full bg-[#054752]" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <div>
                                <p className="font-semibold text-[#054752] text-sm">{ride.from}</p>
                                <p className="text-xs text-[#708C91]">{formatDate(ride.departureTime)}</p>
                            </div>
                            <div>
                                <p className="font-semibold text-[#054752] text-sm">{ride.to}</p>
                                <p className="text-xs text-[#708C91]">{formatDate(ride.arrivalTime)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Driver Profile Card ─────────────────────────────── */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <h2 className="text-sm font-semibold text-[#708C91] uppercase tracking-wide mb-4">Your Driver</h2>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <img src={ride.driver.avatar} alt={ride.driver.name}
                                className="w-16 h-16 rounded-full object-cover border-2 border-[#E6F7FF]" />
                            {ride.driver.verified && (
                                <span className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                                    <FiUserCheck size={12} className="text-white" />
                                </span>
                            )}
                        </div>
                        <div>
                            <p className="font-bold text-[#054752] text-lg">{ride.driver.name}</p>
                            <div className="flex items-center gap-2 text-sm text-[#708C91]">
                                <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
                                <span className="font-medium text-[#054752]">{ride.driver.rating}</span>
                                <span>·</span>
                                <span>{ride.driver.totalRides} rides</span>
                                {ride.driver.verified && (
                                    <span className="text-green-500 flex items-center gap-1">
                                        <FiUserCheck size={13} /> Verified
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Amenities ───────────────────────────────────────── */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <h2 className="text-sm font-semibold text-[#708C91] uppercase tracking-wide mb-4">Amenities</h2>
                    <div className="flex flex-wrap gap-3">
                        {amenities.map(({ key, icon, label }) => (
                            <span key={key}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                  ${ride.amenities?.[key]
                                        ? 'bg-[#E6F7FF] text-[#00AFF5]'
                                        : 'bg-gray-100 text-[#708C91] line-through opacity-60'
                                    }`}>
                                {icon} {label}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ── Safety Notice ────────────────────────────────────── */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex gap-3">
                    <FiAlertCircle className="text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-amber-700 text-sm">
                        <strong>Safety tip:</strong> Never pay outside the TalkNGo platform. All payments are secure and protected.
                    </p>
                </div>

                {/* ── Booking CTA ──────────────────────────────────────── */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-medium text-[#054752]">Seats available</p>
                            <p className="text-2xl font-bold text-[#00AFF5]">{ride.seatsAvailable}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-[#054752]">Seats:</label>
                            <select
                                value={seats}
                                onChange={(e) => setSeats(Number(e.target.value))}
                                className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#00AFF5] text-[#054752]"
                            >
                                {Array.from({ length: ride.seatsAvailable }, (_, i) => i + 1).map((n) => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                        <p className="text-[#708C91] text-sm">Total for {seats} seat{seats > 1 ? 's' : ''}</p>
                        <p className="text-xl font-bold text-[#054752]">₹{ride.price * seats}</p>
                    </div>

                    <button
                        onClick={handleBookClick}
                        className="w-full bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold py-4 rounded-xl transition-colors text-base"
                    >
                        Book {seats} seat{seats > 1 ? 's' : ''} · ₹{ride.price * seats}
                    </button>
                </div>
            </div>

            {/* ── Booking Confirmation Modal ──────────────────────────── */}
            <Modal isOpen={modalOpen} onClose={() => setModal(false)} title="Confirm Booking">
                <div className="flex flex-col gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                        <p className="font-semibold text-[#054752]">{ride.from} → {ride.to}</p>
                        <p className="text-sm text-[#708C91] mt-1">{formatDate(ride.departureTime)}</p>
                        <p className="text-sm text-[#708C91]">Driver: {ride.driver.name}</p>
                        <p className="font-bold text-[#00AFF5] text-lg mt-2">
                            {seats} seat{seats > 1 ? 's' : ''} · ₹{ride.price * seats}
                        </p>
                    </div>
                    <p className="text-sm text-[#708C91]">
                        By confirming, you agree to TalkNGo's terms. Payment will be processed securely.
                    </p>
                    <div className="flex gap-3 mt-2">
                        <button onClick={() => setModal(false)}
                            className="flex-1 py-3 border border-gray-200 rounded-xl text-[#054752] font-medium hover:bg-gray-50 transition-colors">
                            Cancel
                        </button>
                        <button onClick={handleConfirmBooking} disabled={booking}
                            className="flex-1 py-3 bg-[#00AFF5] hover:bg-[#0096D1] text-white rounded-xl font-semibold transition-colors disabled:opacity-60">
                            {booking ? 'Booking...' : 'Confirm Booking'}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
