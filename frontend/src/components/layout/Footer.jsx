import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import toast from 'react-hot-toast';

// comingSoon — used for pages not yet built.
// Shows a toast instead of landing users on the 404 page.
const comingSoon = (e) => {
    e.preventDefault();
    toast('This page is coming soon! 🚀', { icon: '🔧' });
};

const footerLinks = {
    TalkNGo: [
        { label: 'How It Works', to: '/#how-it-works' },  // hash anchor — works with BrowserRouter + scroll
        { label: 'About Us', to: '#', onClick: comingSoon },
        { label: 'Careers', to: '#', onClick: comingSoon },
        { label: 'Press', to: '#', onClick: comingSoon },
    ],
    Support: [
        { label: 'Help Centre', to: '#', onClick: comingSoon },
        { label: 'Contact Us', to: '#', onClick: comingSoon },
        { label: 'Safety', to: '#', onClick: comingSoon },
    ],
    Legal: [
        { label: 'Terms of Service', to: '#', onClick: comingSoon },
        { label: 'Privacy Policy', to: '#', onClick: comingSoon },
        { label: 'Cookie Policy', to: '#', onClick: comingSoon },
    ],
};


export default function Footer() {
    return (
        <footer className="bg-[#054752] text-white pt-14 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Top grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-white/10">

                    {/* Brand Column */}
                    <div className="col-span-2">
                        <Link to="/" className="text-2xl font-bold">
                            <span className="text-[#00AFF5]">Talk</span>NGo
                        </Link>
                        <p className="mt-3 text-white/60 text-sm leading-relaxed max-w-xs">
                            India's trusted ride-sharing platform. Save money, reduce traffic, and travel together.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-4 mt-5">
                            {[
                                { Icon: FiFacebook, href: 'https://facebook.com' },
                                { Icon: FiTwitter, href: 'https://twitter.com' },
                                { Icon: FiInstagram, href: 'https://instagram.com' },
                            ].map(({ Icon, href }) => (
                                <a key={href} href={href} target="_blank" rel="noreferrer"
                                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#00AFF5] flex items-center justify-center transition-colors">
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wide">
                                {section}
                            </h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            to={link.to}
                                            onClick={link.onClick}
                                            className="text-sm text-white/60 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* App Download */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
                    <p className="text-white/50 text-sm">
                        © {new Date().getFullYear()} TalkNGo. All rights reserved.
                    </p>
                    <div className="flex gap-3">
                        <a
                            href="#"
                            className="px-4 py-2 border border-white/20 rounded-lg text-xs text-white/70 hover:border-[#00AFF5] hover:text-white transition-colors flex items-center gap-2"
                        >
                            🍎 App Store
                        </a>
                        <a
                            href="#"
                            className="px-4 py-2 border border-white/20 rounded-lg text-xs text-white/70 hover:border-[#00AFF5] hover:text-white transition-colors flex items-center gap-2"
                        >
                            ▶ Google Play
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
