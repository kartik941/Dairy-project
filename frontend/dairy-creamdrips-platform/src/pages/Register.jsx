import React, { useState } from 'react';
import { useForm } from 'react-hook-form'; // Form logic handle karne ke liye (Spec Page 1)
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify'; // Toaster alerts ke liye (Spec Page 2)

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // React Hook Form initialization
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  // Password matching validation ke liye password ki value ko watch karna
  const passwordValue = watch('password');

  // Form Registration Submit Handler
// Form Registration Submit Handler (Updated for Direct Login)
  const onSignupSubmit = (data) => {
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      
      // Creating a mock user session in localStorage
      const userSession = {
        fullName: data.fullName,
        email: data.email,
        role: 'Customer' // Default assignment (Spec Page 7)
      };
      localStorage.setItem('user_session', JSON.stringify(userSession));
      
      toast.success('🎉 Account Created & Logged In Successfully!');
      navigate('/'); // Redirect directly to home screen!
    }, 1500);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-md w-full space-y-8 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Create Account
          </h2>
          <p className="text-sm text-slate-500">
            Join DairyDrips family for fresh doorstep deliveries.
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit(onSignupSubmit)} className="space-y-5">
          
          {/* 1. Full Name Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="e.g., Harman Bawa"
                {...register('fullName', { required: 'Full name is required' })}
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.fullName ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition`}
              />
            </div>
            {errors.fullName && <p className="text-xs font-semibold text-red-500 mt-1">{errors.fullName.message}</p>}
          </div>

          {/* 2. Email Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                placeholder="name@example.com"
                {...register('email', { 
                  required: 'Email is required', 
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' } 
                })}
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition`}
              />
            </div>
            {errors.email && <p className="text-xs font-semibold text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          {/* 3. Password Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Choose a strong password"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Must be at least 6 characters' }
                })}
                className={`w-full pl-11 pr-12 py-3 bg-slate-50 border ${errors.password ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-xs font-semibold text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          {/* 4. Confirm Password Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Confirm Password</label>
            <div className="relative">
              <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                placeholder="Re-enter password"
                {...register('confirmPassword', { 
                  required: 'Please confirm your password',
                  validate: value => value === passwordValue || 'Passwords do not match'
                })}
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.confirmPassword ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition`}
              />
            </div>
            {errors.confirmPassword && <p className="text-xs font-semibold text-red-500 mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Submit Button with Loading Animation */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-blue-600 transition-all duration-200 flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-md shadow-slate-100 mt-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Sign Up <ArrowRight size={16} />
              </>
            )}
          </button>

        </form>

        {/* Footer Redirect to Login */}
        <div className="text-center pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:underline">
              Sign In here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}