import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiCalendar, FiUsers, FiSearch } from 'react-icons/fi';
import { useRide } from '../../hooks/useRide';

// SearchForm.jsx — Reusable search widget
// Used on: HomePage hero, SearchResults header (edit search)
// Props:
//   compact={true} → smaller horizontal layout (for top bars)
//   defaultValues  → pre-fill from/to/date/seats (used on edit search)

export default function SearchForm({ compact = false, defaultValues = {} }) {
    const navigate = useNavigate();
    const { setSearchParams } = useRide();

    const [form, setForm] = useState({
        from: defaultValues.from || '',
        to: defaultValues.to || '',
        date: defaultValues.date || '',
        seats: defaultValues.seats || 1,
    });

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setSearchParams(form);
        const params = new URLSearchParams(form).toString();
        navigate(`/search?${params}`);
    };

    // ── Compact layout (horizontal, for top bar) ─────────────────────────────
    if (compact) {
        return (
            <form onSubmit={handleSubmit}
                className="flex flex-wrap items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
                <div className="flex items-center gap-1.5 text-sm text-[#054752]">
                    <FiMapPin size={14} className="text-[#00AFF5]" />
                    <input name="from" value={form.from} onChange={handleChange} placeholder="From"
                        className="outline-none w-24 placeholder-[#708C91] text-sm" />
                </div>
                <span className="text-[#E0E0E0]">→</span>
                <div className="flex items-center gap-1.5 text-sm text-[#054752]">
                    <FiMapPin size={14} className="text-[#708C91]" />
                    <input name="to" value={form.to} onChange={handleChange} placeholder="To"
                        className="outline-none w-24 placeholder-[#708C91] text-sm" />
                </div>
                <button type="submit"
                    className="bg-[#00AFF5] hover:bg-[#0096D1] text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1">
                    <FiSearch size={12} /> Search
                </button>
            </form>
        );
    }

    // ── Full layout (hero search form) ───────────────────────────────────────
    return (
        <form onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl p-2 flex flex-col md:flex-row gap-2 w-full max-w-4xl mx-auto">

            {/* From */}
            <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                <FiMapPin className="text-[#00AFF5] shrink-0" />
                <input
                    name="from" value={form.from} onChange={handleChange}
                    placeholder="Leaving from..." required
                    className="w-full outline-none text-[#054752] placeholder-[#708C91] text-sm bg-transparent"
                />
            </div>

            {/* Swap icon (cosmetic) */}
            <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, from: p.to, to: p.from }))}
                className="hidden md:flex items-center justify-center w-10 h-10 self-center shrink-0
          border border-gray-200 rounded-xl hover:border-[#00AFF5] hover:text-[#00AFF5]
          text-[#708C91] transition-colors text-lg"
                title="Swap cities"
            >
                ⇄
            </button>

            {/* To */}
            <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                <FiMapPin className="text-[#708C91] shrink-0" />
                <input
                    name="to" value={form.to} onChange={handleChange}
                    placeholder="Going to..." required
                    className="w-full outline-none text-[#054752] placeholder-[#708C91] text-sm bg-transparent"
                />
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                <FiCalendar className="text-[#00AFF5] shrink-0" />
                <input
                    type="date" name="date" value={form.date} onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]} required
                    className="outline-none text-[#054752] text-sm bg-transparent w-36"
                />
            </div>

            {/* Seats */}
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00AFF5] transition-colors">
                <FiUsers className="text-[#00AFF5] shrink-0" />
                <select name="seats" value={form.seats} onChange={handleChange}
                    className="outline-none text-[#054752] text-sm bg-transparent">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>{n} seat{n > 1 ? 's' : ''}</option>
                    ))}
                </select>
            </div>

            {/* Search Button */}
            <button type="submit"
                className="bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold px-8 py-3
          rounded-xl transition-colors text-sm shrink-0 flex items-center gap-2">
                <FiSearch /> Search
            </button>
        </form>
    );
}
