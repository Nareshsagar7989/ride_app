import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FiMapPin, FiCalendar, FiClock, FiUsers, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { rideService } from '../../api/rideService';

const schema = yup.object({
    from: yup.string().required('Departure city is required'),
    to: yup.string().required('Destination city is required'),
    date: yup.string().required('Date is required'),
    time: yup.string().required('Departure time is required'),
    seats: yup.number().min(1).max(8).required(),
    price: yup.number().min(50, 'Minimum ₹50').required('Price per seat is required'),
    vehicleModel: yup.string().required('Vehicle model is required'),
});

const STEPS = ['Route', 'Schedule', 'Pricing', 'Review'];

// ─── Field component ─────────────────────────────────────────────────────────
// Defined OUTSIDE OfferRidePage so React treats it as a stable component type.
// If defined inside the parent, React creates a brand-new component reference
// on every render → the input remounts → focus is lost after every keystroke.
function Field({ label, name, type = 'text', placeholder, icon: Icon, register, errors }) {
    return (
        <div>
            <label className="block text-sm font-medium text-[#054752] mb-1.5">{label}</label>
            <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                <input {...register(name)} type={type} placeholder={placeholder}
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl outline-none text-sm text-[#054752]
            placeholder-[#708C91] transition-colors
            ${errors[name] ? 'border-red-400' : 'border-gray-200 focus:border-[#00AFF5]'}`} />
            </div>
            {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>}
        </div>
    );
}

export default function OfferRidePage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);

    const { register, handleSubmit, watch, trigger, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { seats: 1, price: 200 },
    });

    const formData = watch();

    // Fields that belong to each step — used to trigger validation per-step
    const STEP_FIELDS = [
        ['from', 'to'],              // Step 0: Route
        ['date', 'time', 'seats'],   // Step 1: Schedule
        ['price', 'vehicleModel'],   // Step 2: Pricing
        [],                          // Step 3: Review (no new input)
    ];

    // Validate only the current step's fields before advancing
    const handleNext = async () => {
        const valid = await trigger(STEP_FIELDS[step]);
        if (valid) setStep((s) => s + 1);
    };

    const onSubmit = async (data) => {
        try {
            await rideService.createRide(data);
            toast.success('🎉 Your ride is published!');
            navigate('/my-rides');
        } catch {
            toast.error('Failed to publish ride. Try again.');
        }
    };


    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-xl mx-auto px-4">
                <h1 className="text-2xl font-bold text-[#054752] mb-2">Offer a Ride</h1>
                <p className="text-[#708C91] text-sm mb-8">Share your journey and split the cost</p>

                {/* Progress Steps */}
                <div className="flex items-center mb-8">
                    {STEPS.map((s, i) => (
                        <div key={s} className="flex items-center flex-1 last:flex-none">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0
                ${i <= step ? 'bg-[#00AFF5] text-white' : 'bg-gray-200 text-[#708C91]'}`}>
                                {i + 1}
                            </div>
                            <span className={`ml-1.5 text-xs font-medium hidden sm:block
                ${i === step ? 'text-[#00AFF5]' : 'text-[#708C91]'}`}>{s}</span>
                            {i < STEPS.length - 1 && (
                                <div className={`flex-1 h-px mx-2 ${i < step ? 'bg-[#00AFF5]' : 'bg-gray-200'}`} />
                            )}
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-5">

                        {/* Step 0: Route */}
                        {step === 0 && (
                            <>
                                <Field label="Leaving from" name="from" placeholder="e.g. Mumbai" icon={FiMapPin} register={register} errors={errors} />
                                <Field label="Going to" name="to" placeholder="e.g. Pune" icon={FiMapPin} register={register} errors={errors} />
                            </>
                        )}

                        {/* Step 1: Schedule */}
                        {step === 1 && (
                            <>
                                <Field label="Date" name="date" type="date" placeholder="" icon={FiCalendar} register={register} errors={errors} />
                                <Field label="Departure Time" name="time" type="time" placeholder="" icon={FiClock} register={register} errors={errors} />
                                <div>
                                    <label className="block text-sm font-medium text-[#054752] mb-1.5">Seats available</label>
                                    <div className="relative">
                                        <FiUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708C91]" />
                                        <select {...register('seats')}
                                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none text-sm text-[#054752] focus:border-[#00AFF5]">
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Step 2: Pricing */}
                        {step === 2 && (
                            <>
                                <Field label="Price per seat (₹)" name="price" type="number" placeholder="e.g. 299" icon={FiDollarSign} register={register} errors={errors} />
                                <Field label="Vehicle model" name="vehicleModel" placeholder="e.g. Maruti Swift" icon={FiMapPin} register={register} errors={errors} />
                                <p className="text-xs text-[#708C91] bg-[#E6F7FF] p-3 rounded-xl">
                                    💡 Tip: Keep prices reasonable to attract more passengers. ₹200–₹500 is ideal for most routes.
                                </p>
                            </>
                        )}

                        {/* Step 3: Review */}
                        {step === 3 && (
                            <div className="space-y-3">
                                <h3 className="font-semibold text-[#054752]">Review your ride</h3>
                                {[
                                    ['Route', `${formData.from} → ${formData.to}`],
                                    ['Date', `${formData.date} at ${formData.time}`],
                                    ['Seats', formData.seats],
                                    ['Price', `₹${formData.price} per seat`],
                                    ['Vehicle', formData.vehicleModel],
                                ].map(([label, value]) => (
                                    <div key={label} className="flex justify-between py-2 border-b border-gray-100">
                                        <span className="text-sm text-[#708C91]">{label}</span>
                                        <span className="text-sm font-medium text-[#054752]">{value}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex gap-3 pt-2">
                            {step > 0 && (
                                <button type="button" onClick={() => setStep(s => s - 1)}
                                    className="flex-1 py-3 border border-gray-200 rounded-xl text-[#054752] font-medium hover:bg-gray-50 transition-colors">
                                    Back
                                </button>
                            )}
                            {step < STEPS.length - 1 ? (
                                <button type="button" onClick={handleNext}
                                    className="flex-1 py-3 bg-[#00AFF5] hover:bg-[#0096D1] text-white rounded-xl font-semibold transition-colors">
                                    Continue →
                                </button>
                            ) : (
                                <button type="submit" disabled={isSubmitting}
                                    className="flex-1 py-3 bg-[#00AFF5] hover:bg-[#0096D1] text-white rounded-xl font-semibold transition-colors disabled:opacity-60">
                                    {isSubmitting ? 'Publishing...' : '🚗 Publish Ride'}
                                </button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
