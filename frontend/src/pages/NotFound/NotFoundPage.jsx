import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="text-center max-w-md">

                {/* 404 Visual */}
                <div className="text-[120px] font-black text-[#E6F7FF] leading-none select-none">
                    404
                </div>

                <div className="text-6xl mt-2 mb-6">🚗💨</div>

                <h1 className="text-2xl font-bold text-[#054752] mb-3">
                    Looks like this ride took a wrong turn
                </h1>
                <p className="text-[#708C91] mb-8 leading-relaxed">
                    The page you're looking for doesn't exist or has been moved.
                    Let's get you back on the right road.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                        onClick={() => navigate('/')}
                        className="px-7 py-3 bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold rounded-xl transition-colors"
                    >
                        Go to Homepage
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-7 py-3 border border-gray-200 hover:border-[#00AFF5] text-[#054752] font-medium rounded-xl transition-colors"
                    >
                        ← Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}
