import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut, FiPlusCircle, FiList } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        toast.success('Logged out successfully!');
        navigate('/');
        setMenuOpen(false);
    };

    const navLinkClass = ({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive ? 'text-[#00AFF5]' : 'text-[#054752] hover:text-[#00AFF5]'
        }`;

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                {/* ── Logo ─────────────────────────────────── */}
                <Link to="/" className="text-2xl font-bold shrink-0">
                    <span className="text-[#00AFF5]">Talk</span>
                    <span className="text-[#054752]">NGo</span>
                </Link>

                {/* ── Desktop Nav Links ─────────────────────── */}
                <div className="hidden md:flex items-center gap-7">
                    <NavLink to="/search" className={navLinkClass}>Find a Ride</NavLink>
                    {isAuthenticated && (
                        <>
                            <NavLink to="/offer" className={navLinkClass}>Offer a Ride</NavLink>
                            <NavLink to="/my-rides" className={navLinkClass}>My Rides</NavLink>
                        </>
                    )}
                </div>

                {/* ── Desktop Auth Buttons ──────────────────── */}
                <div className="hidden md:flex items-center gap-3">
                    {isAuthenticated ? (
                        <>
                            <Link
                                to="/profile"
                                className="flex items-center gap-2 text-[#054752] hover:text-[#00AFF5] transition-colors"
                            >
                                <img
                                    src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=E6F7FF&color=00AFF5`}
                                    alt={user?.name}
                                    className="w-8 h-8 rounded-full object-cover border-2 border-[#E6F7FF]"
                                />
                                <span className="text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-1.5 px-4 py-2 border border-[#00AFF5] text-[#00AFF5] rounded-full text-sm font-medium hover:bg-[#E6F7FF] transition-colors"
                            >
                                <FiLogOut size={14} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm font-medium text-[#054752] hover:text-[#00AFF5] transition-colors"
                            >
                                Log in
                            </Link>
                            <Link
                                to="/signup"
                                className="px-5 py-2 bg-[#00AFF5] hover:bg-[#0096D1] text-white rounded-full text-sm font-semibold transition-colors"
                            >
                                Sign up
                            </Link>
                        </>
                    )}
                </div>

                {/* ── Mobile Hamburger ─────────────────────── */}
                <button
                    className="md:hidden text-[#054752] p-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </nav>

            {/* ── Mobile Menu ──────────────────────────────── */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 shadow-md">
                    <NavLink to="/search" onClick={() => setMenuOpen(false)} className={navLinkClass}>
                        🔍 Find a Ride
                    </NavLink>

                    {isAuthenticated ? (
                        <>
                            <NavLink to="/offer" onClick={() => setMenuOpen(false)} className={navLinkClass}>
                                <span className="flex items-center gap-2"><FiPlusCircle /> Offer a Ride</span>
                            </NavLink>
                            <NavLink to="/my-rides" onClick={() => setMenuOpen(false)} className={navLinkClass}>
                                <span className="flex items-center gap-2"><FiList /> My Rides</span>
                            </NavLink>
                            <NavLink to="/profile" onClick={() => setMenuOpen(false)} className={navLinkClass}>
                                <span className="flex items-center gap-2"><FiUser /> Profile</span>
                            </NavLink>
                            <button
                                onClick={handleLogout}
                                className="text-left text-red-500 text-sm font-medium flex items-center gap-2"
                            >
                                <FiLogOut /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" onClick={() => setMenuOpen(false)} className={navLinkClass}>
                                Log in
                            </NavLink>
                            <NavLink
                                to="/signup"
                                onClick={() => setMenuOpen(false)}
                                className="text-sm font-semibold text-[#00AFF5]"
                            >
                                Sign up free →
                            </NavLink>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}
