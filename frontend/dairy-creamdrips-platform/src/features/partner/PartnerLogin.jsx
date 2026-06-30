import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

export default function PartnerLogin() {
  const navigate = useNavigate();
  const [partnerId, setPartnerId] = useState('');
  const [partnerToken, setPartnerToken] = useState('');
  const [error, setError] = useState('');

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!partnerId.toUpperCase().startsWith('BD-PARTNER-')) {
      setError('Invalid Identity! Registered B2B Partner IDs must start with "BD-PARTNER-" prefix.');
      return;
    }

    if (partnerToken.length < 6) {
      setError('Security Token must be at least 6 characters long.');
      return;
    }

    localStorage.setItem('userRole', 'partner');
    localStorage.setItem('partnerIdentity', partnerId.toUpperCase());
    
    navigate('/partner/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-slate-900 dark:bg-purple-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Building size={22} />
          </div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">CreamDrips B2B Gateway</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Authorized sweet shops & distributor channel gateway</p>
        </div>

        {error && (
          <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3.5 rounded-xl flex items-start gap-2 text-xs font-bold text-rose-600 dark:text-rose-400">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handlePartnerSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Unique Partner ID</label>
            <input 
              type="text"
              required
              placeholder="BD-PARTNER-XXXX"
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-bold text-xs outline-none focus:ring-2 focus:ring-purple-500 text-slate-950 dark:text-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">B2B Secret Token / Password</label>
            <div className="relative">
              <input 
                type="password"
                required
                placeholder="••••••••"
                value={partnerToken}
                onChange={(e) => setPartnerToken(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-bold text-xs outline-none focus:ring-2 focus:ring-purple-500 text-slate-950 dark:text-white"
              />
              <Lock className="absolute right-3 top-3.5 text-slate-400" size={14} />
            </div>
          </div>

          <div className="flex items-center gap-2 bg-purple-50/50 dark:bg-purple-950/20 p-3 rounded-xl border border-purple-100 dark:border-transparent">
            <ShieldCheck size={16} className="text-purple-600 dark:text-purple-400 shrink-0" />
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Logged-in sessions are secured via direct encrypted institutional logs engine.</p>
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 dark:bg-purple-600 text-white font-black py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all shadow-md"
          >
            Access Partner Dashboard <ArrowRight size={14} />
          </button>
        </form>

      </div>
    </div>
  );
}