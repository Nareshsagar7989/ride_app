import { useNavigate } from 'react-router-dom';
import {
    FiMapPin, FiCalendar, FiUsers, FiSearch, FiCreditCard, FiSmile,
    FiShield, FiArrowRight
} from 'react-icons/fi';
import { useState } from 'react';
import { useRide } from '../../hooks/useRide';

// ─── How It Works data ──────────────────────────────────────────────────────
const HOW_IT_WORKS = [
    {
        icon: <FiSearch size={28} />,
        title: 'Find a Ride',
        desc: 'Enter your destination, travel date, and number of seats needed.',
    },
    {
        icon: <FiCreditCard size={28} />,
        title: 'Book & Pay',
        desc: 'Reserve your seat instantly and pay securely through the platform.',
    },
    {
        icon: <FiSmile size={28} />,
        title: 'Travel Together',
        desc: 'Meet your driver, share the journey, and arrive in comfort.',
    },
];

// ─── Popular routes data ────────────────────────────────────────────────────
const POPULAR_ROUTES = [
    { from: 'Mumbai', to: 'Pune', price: 299, time: '2h 30m' },
    { from: 'Delhi', to: 'Agra', price: 349, time: '3h 00m' },
    { from: 'Bangalore', to: 'Chennai', price: 499, time: '5h 00m' },
    { from: 'Hyderabad', to: 'Vijayawada', price: 349, time: '4h 00m' },
    { from: 'Jaipur', to: 'Delhi', price: 279, time: '5h 30m' },
    { from: 'Mumbai', to: 'Nashik', price: 199, time: '3h 00m' },
];

// ─── Stats data ─────────────────────────────────────────────────────────────
const STATS = [
    { value: '10K+', label: 'Happy Riders' },
    { value: '5K+', label: 'Trusted Drivers' },
    { value: '4.8★', label: 'Average Rating' },
    { value: '50K+', label: 'Rides Completed' },
];

export default function HomePage() {
    const navigate = useNavigate();
    const { setSearchParams } = useRide();
    const [form, setForm] = useState({ from: '', to: '', date: '', seats: 1 });

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchParams(form);
        const params = new URLSearchParams(form).toString();
        navigate(`/search?${params}`);
    };

    const handlePopularRoute = (route) => {
        const params = { from: route.from, to: route.to, date: '', seats: 1 };
        setSearchParams(params);
        navigate(`/search?from=${route.from}&to=${route.to}`);
    };

    return (
        <div>

            {/* ── HERO SECTION ──────────────────────────────────────────────── */}
            <section className="bg-gradient-to-br from-[#054752] via-[#0a6678] to-[#054752] text-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                        Your pick of rides<br />
                        <span className="text-[#00AFF5]">at low prices</span>
                    </h1>
                    <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
                        India's trusted ride-sharing platform. Save money, reduce traffic, travel smart.
                    </p>

                    {/* Search Form */}
                    <form
                        onSubmit={handleSearch}
                        className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2 max-w-4xl mx-auto"
                    >
                        {/* From */}
                        <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                            <FiMapPin className="text-[#00AFF5] shrink-0" />
                            <input
                                name="from"
                                value={form.from}
                                onChange={handleChange}
                                placeholder="Leaving from..."
                                required
                                className="w-full outline-none text-[#054752] placeholder-[#708C91] text-sm bg-transparent"
                            />
                        </div>

                        {/* To */}
                        <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                            <FiMapPin className="text-[#708C91] shrink-0" />
                            <input
                                name="to"
                                value={form.to}
                                onChange={handleChange}
                                placeholder="Going to..."
                                required
                                className="w-full outline-none text-[#054752] placeholder-[#708C91] text-sm bg-transparent"
                            />
                        </div>

                        {/* Date */}
                        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                            <FiCalendar className="text-[#00AFF5] shrink-0" />
                            <input
                                type="date"
                                name="date"
                                value={form.date}
                                onChange={handleChange}
                                min={new Date().toISOString().split('T')[0]}
                                required
                                className="outline-none text-[#054752] text-sm bg-transparent w-32"
                            />
                        </div>

                        {/* Seats */}
                        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                            <FiUsers className="text-[#00AFF5] shrink-0" />
                            <select
                                name="seats"
                                value={form.seats}
                                onChange={handleChange}
                                className="outline-none text-[#054752] text-sm bg-transparent"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                    <option key={n} value={n}>{n} seat{n > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold px-8 py-3 rounded-xl transition-colors text-sm shrink-0 flex items-center gap-2"
                        >
                            <FiSearch /> Search
                        </button>
                    </form>
                </div>
            </section>

            {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
            <section className="py-20 bg-white" id="how-it-works">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-[#054752] mb-3">How TalkNGo Works</h2>
                    <p className="text-[#708C91] mb-12 max-w-xl mx-auto">
                        Simple steps to start sharing rides across India
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {HOW_IT_WORKS.map((step, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center gap-4 p-8 rounded-2xl hover:bg-[#E6F7FF] transition-colors group cursor-default"
                            >
                                <div className="w-16 h-16 bg-[#E6F7FF] group-hover:bg-white text-[#00AFF5] rounded-2xl flex items-center justify-center transition-colors">
                                    {step.icon}
                                </div>
                                <div className="w-8 h-8 bg-[#00AFF5] text-white rounded-full flex items-center justify-center text-sm font-bold -mt-2">
                                    {i + 1}
                                </div>
                                <h3 className="text-xl font-semibold text-[#054752]">{step.title}</h3>
                                <p className="text-[#708C91] leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── POPULAR ROUTES ────────────────────────────────────────────── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-[#054752] mb-3 text-center">Popular Routes</h2>
                    <p className="text-[#708C91] mb-10 text-center">Tap a route to search instantly</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {POPULAR_ROUTES.map((route, i) => (
                            <button
                                key={i}
                                onClick={() => handlePopularRoute(route)}
                                className="bg-white rounded-2xl p-5 border border-gray-100 text-left cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
                            >
                                <div className="flex items-center gap-2 font-semibold text-[#054752] group-hover:text-[#00AFF5] transition-colors">
                                    <span>{route.from}</span>
                                    <FiArrowRight className="text-[#00AFF5]" />
                                    <span>{route.to}</span>
                                </div>
                                <p className="text-[#708C91] text-sm mt-1">🕐 {route.time}</p>
                                <p className="text-[#00AFF5] font-bold text-lg mt-3">
                                    From ₹{route.price}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TRUST / STATS BANNER ──────────────────────────────────────── */}
            <section className="py-16 bg-[#00AFF5]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                        {STATS.map((s, i) => (
                            <div key={i}>
                                <p className="text-4xl md:text-5xl font-bold">{s.value}</p>
                                <p className="text-blue-100 mt-2 text-sm">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHY CHOOSE US ─────────────────────────────────────────────── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-[#054752] mb-4">
                                Travel smarter,<br />not harder
                            </h2>
                            <p className="text-[#708C91] mb-8 leading-relaxed">
                                Join thousands of Indians already sharing rides daily. Save up to
                                70% on travel costs while reducing your carbon footprint.
                            </p>
                            <div className="flex flex-col gap-4">
                                {[
                                    { icon: '✅', text: 'Verified drivers with profile ratings' },
                                    { icon: '🔒', text: 'Secure payments — never pay outside the app' },
                                    { icon: '📍', text: 'Real-time ride tracking' },
                                    { icon: '💬', text: 'In-app messaging with your driver' },
                                ].map((f, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <span className="text-xl">{f.icon}</span>
                                        <span className="text-[#054752] font-medium">{f.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-[#E6F7FF] to-[#b3e6ff] rounded-3xl p-10 flex flex-col items-center text-center">
                            <div className="text-6xl mb-4">🚗</div>
                            <h3 className="text-2xl font-bold text-[#054752] mb-2">Ready to ride?</h3>
                            <p className="text-[#708C91] mb-6">Create a free account and start saving today.</p>
                            <button
                                onClick={() => navigate('/signup')}
                                className="bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold px-8 py-3 rounded-full transition-colors"
                            >
                                Get Started Free →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
