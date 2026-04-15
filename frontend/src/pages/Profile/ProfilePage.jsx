import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiStar } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        toast.success('Logged out successfully!');
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-2xl mx-auto px-4">
                <h1 className="text-2xl font-bold text-[#054752] mb-8">My Profile</h1>

                {/* Profile Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <div className="flex items-center gap-5">
                        <img
                            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=E6F7FF&color=00AFF5&size=80`}
                            alt={user?.name}
                            className="w-20 h-20 rounded-full object-cover border-4 border-[#E6F7FF]"
                        />
                        <div>
                            <h2 className="text-xl font-bold text-[#054752]">{user?.name}</h2>
                            <p className="text-[#708C91] text-sm">
                                Member since {user?.createdAt
                                    ? new Date(user.createdAt).getFullYear()
                                    : new Date().getFullYear()}
                            </p>
                            {user?.rating && (
                                <div className="flex items-center gap-1 mt-1 text-sm text-[#708C91]">
                                    <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
                                    <span className="font-medium text-[#054752]">{user.rating}</span>
                                    <span>rating</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <h3 className="text-sm font-semibold text-[#708C91] uppercase tracking-wide mb-4">Contact Info</h3>
                    <div className="space-y-4">
                        {[
                            { icon: FiUser, label: 'Full Name', value: user?.name || '—' },
                            { icon: FiMail, label: 'Email', value: user?.email || '—' },
                            { icon: FiPhone, label: 'Phone', value: user?.phone || '—' },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-center gap-4">
                                <div className="w-9 h-9 bg-[#E6F7FF] rounded-xl flex items-center justify-center">
                                    <Icon size={16} className="text-[#00AFF5]" />
                                </div>
                                <div>
                                    <p className="text-xs text-[#708C91]">{label}</p>
                                    <p className="text-sm font-medium text-[#054752]">{value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <h3 className="text-sm font-semibold text-[#708C91] uppercase tracking-wide mb-4">Quick Links</h3>
                    <div className="flex flex-col divide-y divide-gray-50">
                        {[
                            { label: '🚗 My Rides', path: '/my-rides' },
                            { label: '➕ Offer a Ride', path: '/offer' },
                            { label: '🔍 Find a Ride', path: '/search' },
                        ].map(({ label, path }) => (
                            <button key={path} onClick={() => navigate(path)}
                                className="text-left py-3 text-sm font-medium text-[#054752] hover:text-[#00AFF5] transition-colors">
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Logout */}
                <button onClick={handleLogout}
                    className="w-full py-3 border border-red-200 text-red-500 hover:bg-red-50 rounded-2xl font-medium transition-colors text-sm">
                    Logout
                </button>
            </div>
        </div>
    );
}
