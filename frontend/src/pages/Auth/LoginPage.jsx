import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../api/authService';

// ─── Validation schema ───────────────────────────────────────────────────────
const schema = yup.object({
    email: yup.string().email('Enter a valid email').required('Email is required'),
    password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [showPwd, setShowPwd] = useState(false);

    // Redirect to previous page after login (or home)
    const from = location.state?.from?.pathname || '/';

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        try {
            const res = await authService.login(data);
            login(res.data.user, res.data.token);
            toast.success(`Welcome back, ${res.data.user.name}! 👋`);
            navigate(from, { replace: true });
        } catch (err) {
            const msg = err?.response?.data?.message || 'Invalid email or password';
            toast.error(msg);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold block text-center mb-8">
                        <span className="text-[#00AFF5]">Talk</span>
                        <span className="text-[#054752]">NGo</span>
                    </Link>

                    <h1 className="text-2xl font-bold text-[#054752] mb-1">Welcome back</h1>
                    <p className="text-[#708C91] text-sm mb-7">Log in to your TalkNGo account</p>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-[#054752] mb-1.5">
                                Email address
                            </label>
                            <div className="relative">
                                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                                <input
                                    {...register('email')}
                                    type="email"
                                    placeholder="you@example.com"
                                    className={`w-full pl-10 pr-4 py-3 border rounded-xl outline-none text-sm text-[#054752]
                    transition-colors placeholder-[#708C91]
                    ${errors.email
                                            ? 'border-red-400 focus:border-red-400'
                                            : 'border-gray-200 focus:border-[#00AFF5]'
                                        }`}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="text-sm font-medium text-[#054752]">Password</label>
                                <button
                                    type="button"
                                    className="text-xs text-[#00AFF5] hover:underline"
                                    onClick={() => toast('Password reset coming soon!')}
                                >
                                    Forgot password?
                                </button>
                            </div>
                            <div className="relative">
                                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                                <input
                                    {...register('password')}
                                    type={showPwd ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    className={`w-full pl-10 pr-10 py-3 border rounded-xl outline-none text-sm text-[#054752]
                    transition-colors placeholder-[#708C91]
                    ${errors.password
                                            ? 'border-red-400 focus:border-red-400'
                                            : 'border-gray-200 focus:border-[#00AFF5]'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPwd(!showPwd)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#708C91] hover:text-[#054752]"
                                >
                                    {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold py-3 rounded-xl
                transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                        >
                            {isSubmitting ? 'Logging in...' : 'Log in'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6">
                        <hr className="flex-1 border-gray-200" />
                        <span className="text-xs text-[#708C91]">or</span>
                        <hr className="flex-1 border-gray-200" />
                    </div>

                    {/* Sign up link */}
                    <p className="text-center text-sm text-[#708C91]">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-[#00AFF5] font-semibold hover:underline">
                            Sign up free
                        </Link>
                    </p>
                </div>

                {/* Back to home */}
                <p className="text-center mt-5 text-sm text-[#708C91]">
                    <Link to="/" className="hover:text-[#00AFF5] transition-colors">
                        ← Back to TalkNGo
                    </Link>
                </p>
            </div>
        </div>
    );
}
