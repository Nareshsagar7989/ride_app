import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

// Modal.jsx — Reusable popup dialog for confirmations, alerts, forms

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {

    // Close modal on Escape key press
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    // Prevent background scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    const sizes = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
    };

    return (
        // Dark overlay — click outside to close
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            onClick={onClose}
        >
            {/* Modal card — stop click propagation so it doesn't close */}
            <div
                className={`bg-white rounded-2xl shadow-2xl w-full ${sizes[size]} animate-fade-in`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-[#054752]">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-[#708C91] hover:text-[#054752] hover:bg-gray-100 p-1 rounded-lg transition-colors"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-6 py-5">
                    {children}
                </div>
            </div>
        </div>
    );
}
