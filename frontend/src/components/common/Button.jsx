// Button.jsx — Reusable button with 4 variants: primary, outline, ghost, danger

export default function Button({
    children,
    variant = 'primary',   // 'primary' | 'outline' | 'ghost' | 'danger'
    size = 'md',           // 'sm' | 'md' | 'lg'
    fullWidth = false,
    isLoading = false,
    disabled = false,
    onClick,
    type = 'button',
    className = '',
}) {
    // Base styles applied to all variants
    const base = `inline-flex items-center justify-center font-semibold rounded-xl 
    transition-all duration-200 cursor-pointer disabled:opacity-50 
    disabled:cursor-not-allowed focus:outline-none`;

    // Variant styles
    const variants = {
        primary: 'bg-[#00AFF5] hover:bg-[#0096D1] text-white shadow-sm hover:shadow-md',
        outline: 'border-2 border-[#00AFF5] text-[#00AFF5] hover:bg-[#E6F7FF]',
        ghost: 'text-[#054752] hover:bg-gray-100',
        danger: 'bg-red-500 hover:bg-red-600 text-white',
    };

    // Size styles
    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || isLoading}
            className={`
        ${base}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
        >
            {isLoading ? (
                <>
                    <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Loading...
                </>
            ) : (
                children
            )}
        </button>
    );
}
