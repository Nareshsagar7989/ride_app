import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../api/authService';

// ─── Validation schema ────────────────────────────────────────────────────────
const schema = yup.object({
    name: yup.string().min(2, 'Name too short').required('Name is required'),
    email: yup.string().email('Enter a valid email').required('Email is required'),
    phone: yup.string().matches(/^[6-9]\d{9}$/, 'Enter valid 10-digit mobile number').required('Phone is required'),
    password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
    confirmPassword: yup.string()
        .oneOf([yup.ref('password')], 'Passwords do not match')
        .required('Please confirm your password'),
});

// ─── Password strength indicator ─────────────────────────────────────────────
function PasswordStrength({ password }) {
    if (!password) return null;
    const strength = password.length >= 10 ? 'Strong' : password.length >= 6 ? 'Medium' : 'Weak';
    const colors = { Strong: 'bg-green-500', Medium: 'bg-yellow-400', Weak: 'bg-red-400' };
    const widths = { Strong: 'w-full', Medium: 'w-2/3', Weak: 'w-1/3' };
    return (
        <div className="mt-1.5">
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${colors[strength]} ${widths[strength]}`} />
            </div>
            <p className="text-xs text-[#708C91] mt-0.5">Password strength: <span className="font-medium">{strength}</span></p>
        </div>
    );
}

export default function SignUpPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [showPwd, setShowPwd] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: yupResolver(schema) });

    const passwordValue = watch('password', '');

    const onSubmit = async (data) => {
        try {
            const { confirmPassword, ...payload } = data;
            const res = await authService.signup(payload);
            login(res.data.user, res.data.token);
            toast.success(`Welcome to TalkNGo, ${res.data.user.name}! 🎉`);
            navigate('/');
        } catch (err) {
            const msg = err?.response?.data?.message || 'Signup failed. Try again.';
            toast.error(msg);
        }
    };

    // Helper — renders a labelled input with icon and error
    const Field = ({ label, name, type = 'text', placeholder, icon: Icon, children }) => (
        <div>
            <label className="block text-sm font-medium text-[#054752] mb-1.5">{label}</label>
            <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                <input
                    {...register(name)}
                    type={type}
                    placeholder={placeholder}
                    className={`w-full pl-10 pr-10 py-3 border rounded-xl outline-none text-sm text-[#054752]
            transition-colors placeholder-[#708C91]
            ${errors[name] ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#00AFF5]'}`}
                />
                {children}
            </div>
            {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-lg p-8">

                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold block text-center mb-8">
                        <span className="text-[#00AFF5]">Talk</span>
                        <span className="text-[#054752]">NGo</span>
                    </Link>

                    <h1 className="text-2xl font-bold text-[#054752] mb-1">Create your account</h1>
                    <p className="text-[#708C91] text-sm mb-7">Join thousands of riders across India</p>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

                        {/* Full Name */}
                        <Field label="Full Name" name="name" placeholder="Ravi Kumar" icon={FiUser} />

                        {/* Email */}
                        <Field label="Email Address" name="email" type="email" placeholder="you@example.com" icon={FiMail} />

                        {/* Phone */}
                        <Field label="Mobile Number" name="phone" placeholder="9876543210" icon={FiPhone} />

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-[#054752] mb-1.5">Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                                <input
                                    {...register('password')}
                                    type={showPwd ? 'text' : 'password'}
                                    placeholder="Min 6 characters"
                                    className={`w-full pl-10 pr-10 py-3 border rounded-xl outline-none text-sm text-[#054752]
                    transition-colors placeholder-[#708C91]
                    ${errors.password ? 'border-red-400' : 'border-gray-200 focus:border-[#00AFF5]'}`}
                                />
                                <button type="button" onClick={() => setShowPwd(!showPwd)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#708C91] hover:text-[#054752]">
                                    {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                </button>
                            </div>
                            {errors.password
                                ? <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                                : <PasswordStrength password={passwordValue} />
                            }
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-[#054752] mb-1.5">Confirm Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                                <input
                                    {...register('confirmPassword')}
                                    type={showConfirm ? 'text' : 'password'}
                                    placeholder="Repeat your password"
                                    className={`w-full pl-10 pr-10 py-3 border rounded-xl outline-none text-sm text-[#054752]
                    transition-colors placeholder-[#708C91]
                    ${errors.confirmPassword ? 'border-red-400' : 'border-gray-200 focus:border-[#00AFF5]'}`}
                                />
                                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#708C91] hover:text-[#054752]">
                                    {showConfirm ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#00AFF5] hover:bg-[#0096D1] text-white font-semibold py-3 rounded-xl
                transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                        >
                            {isSubmitting ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-[#708C91] mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#00AFF5] font-semibold hover:underline">Log in</Link>
                    </p>
                </div>

                <p className="text-center mt-5 text-sm text-[#708C91]">
                    <Link to="/" className="hover:text-[#00AFF5] transition-colors">← Back to TalkNGo</Link>
                </p>
            </div>
        </div>
    );
}
