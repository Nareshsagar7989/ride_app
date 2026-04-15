// Loader.jsx — Full-page or inline spinner shown during API calls / lazy loading

export default function Loader({ fullScreen = false }) {
    if (fullScreen) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-14 h-14 border-4 border-[#E6F7FF] border-t-[#00AFF5] rounded-full animate-spin" />
                    <p className="text-[#708C91] text-sm font-medium">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center py-16">
            <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-[#E6F7FF] border-t-[#00AFF5] rounded-full animate-spin" />
                <p className="text-[#708C91] text-sm">Loading rides...</p>
            </div>
        </div>
    );
}
