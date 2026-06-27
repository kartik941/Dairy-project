import React, { useState } from 'react';
import { useForm } from 'react-hook-form'; // Page 1 requirement
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify'; // Page 2 requirement

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // React Hook Form initialization (Spec Page 1)
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Form Submission Handler (Mock API Integration Layer) 
  const onSubmit = (data) => {
    setIsLoading(true);
    
    // Fake timeout to mock API delay and show loading state (Spec Page 7)
    setTimeout(() => {
      setIsLoading(false);
      
      // 🔥 FIXED: Storing session in localStorage before routing so navbar reads the profile trigger immediately
      const mockSession = {
        fullName: data.email ? data.email.split('@')[0] : 'Harman Bawa',
        email: data.email || 'customer@drips.com',
        role: data.email.includes('admin') ? 'Admin' : (data.email.includes('partner') ? 'Partner' : 'Customer')
      };
      localStorage.setItem('user_session', JSON.stringify(mockSession));
      
      // Temporary static routing based on email role selection for test
      if (data.email.includes('admin')) {
        toast.success('Welcome back, Admin! 🚀');
        navigate('/admin/dashboard'); // Redirect to Admin 
      } else if (data.email.includes('partner')) {
        toast.success('Welcome back, Business Partner! 🤝');
        navigate('/partner/dashboard'); // Redirect to Partner 
      } else {
        toast.success('Login Successful! Welcome to DairyDrips 🥛');
        navigate('/'); // Redirect to Home for normal customers 
      }
    }, 1500);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-md w-full space-y-8 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm">
        
        {/* Header Title */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-500">
            Access your dashboard, products, and premium drips.
          </p>
        </div>

        {/* Form Container (Spec Page 1) */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* 1. Email Field Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                placeholder="Hint: admin@drips.com or customer@drips.com"
                {...register('email', { 
                  required: 'Email is required', 
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } 
                })}
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition`}
              />
            </div>
            {errors.email && <p className="text-xs font-semibold text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          {/* 2. Password Field Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
              <a href="#" className="text-xs font-bold text-blue-600 hover:underline">Forgot?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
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

          {/* Role Helper Info Note box */}
          <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100 text-[11px] text-blue-700 font-medium">
            💡 **Testing Tip**: Type **admin@drips.com** to load Admin panel, or any normal email for Customer view!
          </div>

          {/* 3. Submit Button with Loading State (Spec Page 7) */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-blue-600 transition-all duration-200 flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-md shadow-slate-100"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Sign In <ArrowRight size={16} />
              </>
            )}
          </button>

        </form>

        {/* Form Footer Redirect */}
        <div className="text-center pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-blue-600 hover:underline">
              Create free account
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}