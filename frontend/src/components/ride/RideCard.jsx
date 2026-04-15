import { useNavigate } from 'react-router-dom';
import { FiStar, FiUserCheck, FiArrowRight, FiWind, FiMusic, FiPackage } from 'react-icons/fi';
import { formatDate } from '../../utils/formatDate';

export default function RideCard({ ride }) {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/ride/${ride.id}`)}
            className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col sm:flex-row
        items-start sm:items-center justify-between gap-4 cursor-pointer
        hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
        >
            {/* ── Driver Info ──────────────────────────────── */}
            <div className="flex items-center gap-3 min-w-[160px]">
                <div className="relative">
                    <img
                        src={ride.driver.avatar}
                        alt={ride.driver.name}
                        loading="lazy"
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#E6F7FF]"
                    />
                    {ride.driver.verified && (
                        <span className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5">
                            <FiUserCheck size={10} className="text-white" />
                        </span>
                    )}
                </div>
                <div>
                    <p className="font-semibold text-[#054752] text-sm">{ride.driver.name}</p>
                    <div className="flex items-center gap-1 text-xs text-[#708C91]">
                        <FiStar className="text-yellow-400 fill-yellow-400" size={12} />
                        <span>{ride.driver.rating}</span>
                        <span className="text-[#E0E0E0]">·</span>
                        <span>{ride.driver.totalRides} rides</span>
                    </div>
                </div>
            </div>

            {/* ── Route & Time ─────────────────────────────── */}
            <div className="flex-1 text-center">
                <div className="flex items-center justify-center gap-2 font-semibold text-[#054752] group-hover:text-[#00AFF5] transition-colors">
                    <span>{ride.from}</span>
                    <FiArrowRight className="text-[#00AFF5] shrink-0" />
                    <span>{ride.to}</span>
                </div>
                <p className="text-sm text-[#708C91] mt-1">{formatDate(ride.departureTime)}</p>

                {/* Amenities */}
                <div className="flex items-center justify-center gap-3 mt-2">
                    {ride.amenities?.ac && (
                        <span title="AC" className="text-[#00AFF5]"><FiWind size={14} /></span>
                    )}
                    {ride.amenities?.music && (
                        <span title="Music" className="text-[#00AFF5]"><FiMusic size={14} /></span>
                    )}
                    {ride.amenities?.luggage && (
                        <span title="Luggage space" className="text-[#00AFF5]"><FiPackage size={14} /></span>
                    )}
                </div>
            </div>

            {/* ── Price & Seats ────────────────────────────── */}
            <div className="text-right min-w-[110px]">
                <p className="text-2xl font-bold text-[#00AFF5]">₹{ride.price}</p>
                <p className="text-xs text-[#708C91] mt-0.5">per seat</p>
                <span
                    className={`inline-block mt-2 px-3 py-0.5 text-xs rounded-full font-medium
            ${ride.seatsAvailable <= 1
                            ? 'bg-red-50 text-red-500'
                            : ride.seatsAvailable <= 2
                                ? 'bg-yellow-50 text-yellow-600'
                                : 'bg-[#E6F7FF] text-[#00AFF5]'
                        }`}
                >
                    {ride.seatsAvailable} seat{ride.seatsAvailable > 1 ? 's' : ''} left
                </span>
            </div>
        </div>
    );
}
