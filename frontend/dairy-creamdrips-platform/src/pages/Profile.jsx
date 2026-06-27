import React, { useState, useEffect } from 'react';
import { User, Ticket, Sparkles, PackageOpen, Clock, Shield, Bell, CreditCard, ExternalLink, Star } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Profile() {
  const [currentUser, setCurrentUser] = useState({
    fullName: "Harman Bawa", 
    email: "harmanbawa@cu.edu.in",
    role: "Customer",
    walletBalance: 350,
    joinDate: "June 2025"
  });

  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    const activeSessionUser = localStorage.getItem('user') || localStorage.getItem('logged_in_user');
    if (activeSessionUser) {
      try {
        const parsed = JSON.parse(activeSessionUser);
        setCurrentUser(prev => ({
          ...prev,
          fullName: parsed.fullName || parsed.name || prev.fullName,
          email: parsed.email || prev.email
        }));
      } catch (e) { console.error(e); }
    }

    const savedActiveOrder = localStorage.getItem('latest_active_preorder');
    if (savedActiveOrder) {
      const parsedOrder = JSON.parse(savedActiveOrder);
      setActiveOrder(parsedOrder);

      const backendNotificationTimer = setTimeout(() => {
        setActiveOrder(prev => {
          if (prev && prev.status === "Pending Pickup") {
            toast.info(`🥛 Order Token [${prev.id}] is Freshly Packed & Ready at Counter!`, {
              position: "top-right",
              autoClose: 5000
            });
            const updated = { ...prev, status: "Ready for Pickup" };
            localStorage.setItem('latest_active_preorder', JSON.stringify(updated));
            return updated;
          }
          return prev;
        });
      }, 6000);

      return () => clearTimeout(backendNotificationTimer);
    }
  }, []);

  const userInitial = currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'H';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* PROFILE HEADER PANEL */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-300 hover:shadow-md">
        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-2xl shadow-xl shrink-0 transition-transform duration-500 hover:scale-105 select-none">
            {userInitial}
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{currentUser.fullName}</h3>
              <span className="text-[10px] font-black bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 px-2 py-0.5 rounded-md border border-transparent dark:border-blue-500/30 uppercase tracking-wider">
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{currentUser.email}</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">Account Session Validated</p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/60 p-4 rounded-2xl flex items-center gap-3 text-right group transition-all duration-300">
          <div className="space-y-0.5">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Drips Balance</p>
            <p className="text-xl font-black text-slate-900 dark:text-white">₹{currentUser.walletBalance}</p>
          </div>
          <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md">
            <Sparkles size={18} />
          </div>
        </div>
      </div>

      {/* 🔥 RESTORED DYNAMIC MEMBERSHIP PROGRESS MILESTONE (10 ORDERS TARGET) */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 dark:from-slate-950 dark:to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden group transition-all duration-300 animate-in zoom-in-95">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform group-hover:scale-125 transition-transform duration-700">
          <Star size={120} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <Star className="text-amber-400 fill-amber-400" size={16} />
            <span className="text-xs font-black uppercase tracking-widest text-amber-400">DairyDrips Loyalty Circle</span>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl font-black tracking-tight">Hey {currentUser.fullName.split(' ')[0]}, you are 3 Pre-Orders away from Elite Tier!</h4>
            <p className="text-xs text-slate-400 font-medium">Unlock automatic 5% counter discount and priority queue pass inside university campus slots.</p>
          </div>
          <div className="space-y-1.5 pt-2">
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-700/50">
              <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-400 h-full w-2/3 rounded-full" />
            </div>
            <div className="flex justify-between text-[10px] font-black tracking-wide text-slate-400">
              <span>6 ORDERS DONE</span>
              <span>10 ORDERS TARGET</span>
            </div>
          </div>
        </div>
      </div>

      {/* THREE COLUMN DETAILS MATRIX GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT COLUMN: ACTIVE pre-order requests logs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 border-b dark:border-slate-800 pb-3">
            <Clock className="text-blue-600 dark:text-blue-400" size={20} />
            <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">Active Pre-Orders Requests</h3>
          </div>

          {!activeOrder ? (
            <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-slate-400 text-xs font-bold space-y-3 shadow-sm">
              <PackageOpen size={40} className="mx-auto text-slate-300 animate-bounce" />
              <div className="space-y-1">
                <p className="text-slate-700 dark:text-slate-300 text-sm font-black">No Active Pre-Orders</p>
                <p className="text-slate-400 font-medium">Bhai, counter pickup ke liye pehle shop se products pre-order kijiye.</p>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between hover:border-slate-200 dark:hover:border-slate-700/60 transition-all duration-300 shadow-md">
              
              <div className="flex justify-between items-start gap-2 border-b dark:border-slate-800/60 pb-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Ticket size={14} className="text-blue-600" /> Token ID: <span className="font-mono text-blue-600 dark:text-blue-400">{activeOrder.id}</span>
                  </p>
                  <p className="text-[11px] text-slate-400 font-bold">📅 Generation Time: {activeOrder.date}</p>
                </div>
                
                {/* 🔥 FIXED HIGH-CONTRAST AMBER FOR PENDING PICKUP IN DARK MODE */}
                <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider border transition-all duration-300 ${
                  activeOrder.status === "Ready for Pickup"
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30 border-emerald-200 shadow-sm' 
                    : 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300 border-amber-300 dark:border-amber-500/50 font-black shadow-sm'
                }`}>
                  ● {activeOrder.status}
                </span>
              </div>

              {/* REAL DETAILED ORDER ITEM LOG STATEMENT */}
              <div className="space-y-2.5 py-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ordered Product Matrix</p>
                {activeOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs font-semibold bg-slate-50/50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-transparent dark:border-slate-800/60">
                    <span className="text-slate-800 dark:text-slate-200">{item.name} <span className="text-blue-600 dark:text-blue-400 font-black ml-1">×{item.qty}</span></span>
                    <span className="font-black text-slate-900 dark:text-white">₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/30 border-t dark:border-slate-800 pt-3 flex items-center justify-between text-xs mt-auto rounded-xl p-3">
                <div className="space-y-0.5">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Arrival Slot</p>
                  <p className="font-black text-blue-600 dark:text-blue-400 tracking-wide">{activeOrder.slot}</p>
                </div>
                <div className="text-right space-y-0.5">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Grand Total Paid/Counter Bill</p>
                  <p className="font-black text-slate-900 dark:text-white text-base">₹{activeOrder.total}</p>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* RIGHT COLUMN: ACCOUNT UTILITIES */}
        <div className="space-y-4 sticky top-6">
          <div className="flex items-center gap-2 border-b dark:border-slate-800 pb-3">
            <Shield className="text-blue-600" size={20} />
            <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">Account Parameters</h3>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm divide-y dark:divide-slate-800 text-xs">
            <div className="flex items-center justify-between py-3 cursor-pointer group transition-colors duration-200">
              <div className="flex items-center gap-2.5 font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-500 transition-colors">
                <User size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                <span>Personal Profile Records</span>
              </div>
              <ExternalLink size={12} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </div>

            <div className="flex items-center justify-between py-3 cursor-pointer group">
              <div className="flex items-center gap-2.5 font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-500 transition-colors">
                <Bell size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                <span>Token Status Alert Prefs</span>
              </div>
              <span className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 font-black px-1.5 py-0.5 rounded text-[9px] tracking-wide animate-pulse">ACTIVE</span>
            </div>

            <div className="flex items-center justify-between py-3 cursor-pointer group">
              <div className="flex items-center gap-2.5 font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-500 transition-colors">
                <CreditCard size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                <span>Saved VPA Banking IDs</span>
              </div>
              <ExternalLink size={12} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}