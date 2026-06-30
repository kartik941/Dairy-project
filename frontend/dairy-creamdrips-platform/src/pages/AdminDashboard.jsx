import React, { useState } from 'react';
import { ShieldCheck, BarChart3, Users, DollarSign, Package, CheckCircle2, Clock, XCircle, ArrowRight, Layers } from 'lucide-react';

export default function AdminDashboard() {
  // Analytical overall performance metrics metrics
  const [metrics] = useState({
    totalSales: 85240,
    activePartners: 14,
    pendingOrdersCount: 3,
    inventoryStockAlerts: 1
  });

  // Mock sales pipeline timeline data for our dynamic micro chart graph lines
  const [graphData] = useState([
    { month: 'Jan', sales: 45000, height: '45%' },
    { month: 'Feb', sales: 58000, height: '58%' },
    { month: 'Mar', sales: 62000, height: '62%' },
    { month: 'Apr', sales: 79000, height: '79%' },
    { month: 'May', sales: 81000, height: '81%' },
    { month: 'Jun', sales: 85240, height: '85%' }
  ]);

  // Combined incoming central system orders collection
  const [orders, setOrders] = useState([
    { id: "CD-B2B-2026-902", account: "Bawa Dairy Sweet Shop", type: "B2B Partner", amount: 24200, status: "Pending", date: "Today, 09:30 AM" },
    { id: "CD-RTL-2026-104", account: "Rahul Sharma", type: "Retail Customer", amount: 450, status: "Dispatched", date: "Today, 08:15 AM" },
    { id: "CD-B2B-2026-891", account: "Campus Café Outlet", type: "B2B Partner", amount: 48500, status: "Delivered", date: "Yesterday" },
    { id: "CD-RTL-2026-101", account: "Amanpreet Kaur", type: "Retail Customer", amount: 1250, status: "Delivered", date: "2 days ago" }
  ]);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-700">
      
      {/* 1. ROOT OWNER ADMINISTRATIVE PROFILE HEADER BANNER */}
      <div className="bg-linear-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-6 rounded-3xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden group">
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-emerald-400" size={18} />
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Master Console Session Active</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-white">Harman Bawa Control Platform</h2>
          <p className="text-xs text-slate-400 max-w-xl">Central analytical engine routing real-time milk parameters, commercial B2B credit dispatches, and global revenue scales.</p>
        </div>
        
        <div className="bg-slate-900/90 border border-slate-800 px-5 py-3 rounded-2xl text-right shrink-0 backdrop-blur-md shadow-md w-full md:w-auto">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-wider">Ownership Clearance</p>
          <p className="text-sm font-black text-white tracking-wide flex items-center gap-1.5 justify-end mt-0.5">
            ⚡ Root Administrator
          </p>
        </div>
      </div>

      {/* 2. LIVE EXECUTIVE STATS METRIC COUNTERS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Gross Financial Flow", value: `₹${metrics.totalSales}`, icon: <DollarSign size={20} />, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
          { label: "Verified Corporate Channels", value: metrics.activePartners, icon: <Users size={20} />, color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
          { label: "Awaiting Action Queue", value: metrics.pendingOrdersCount, icon: <Clock size={20} />, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
          { label: "Inventory Threshold Warnings", value: metrics.inventoryStockAlerts, icon: <Package size={20} />, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm flex items-center justify-between transition-all hover:border-slate-300 dark:hover:border-slate-700">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-xl border ${stat.color} shrink-0`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* 3. MID LAYER GRAPH SECTION AND SYSTEM METRICS COMPONENT MAP */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* REVENUE GROWTH GRAPH METRIC */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <BarChart3 className="text-indigo-500" size={16} /> 2026 Commercial Revenue Analytics Trend
            </h3>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-950 font-black px-2 py-1 rounded text-slate-500 self-start sm:self-auto">Live Scale Updates</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-1.5 sm:gap-2 pt-4 px-1">
            {graphData.map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <div className="w-full bg-linear-to-t from-indigo-600 to-pink-500 dark:from-indigo-900 dark:to-pink-500/80 rounded-t-md sm:rounded-t-lg transition-all duration-500 group-hover:opacity-80 relative shadow-md" style={{ height: bar.height }}>
                  <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md z-20">
                    ₹{bar.sales}
                  </div>
                </div>
                <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-wider mt-1">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SYSTEM STATUS & HEALTH CHECKS LOGS MATRIX */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Layers className="text-indigo-500" size={16} /> Micro-System Health Monitor
          </h3>
          <div className="space-y-3">
            {[
              { component: "CreamDrips Gateway", log: "API Port 5000 Active", pulse: "bg-emerald-500" },
              { component: "B2B Authentication Module", log: "Identity Guards Armed", pulse: "bg-emerald-500" },
              { component: "Database Integration Pool", log: "Local Sandbox Fallback Sync", pulse: "bg-amber-400" }
            ].map((sys, idx) => (
              <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white leading-none">{sys.component}</p>
                  <span className="text-[10px] text-slate-400 font-bold mt-1 inline-block">{sys.log}</span>
                </div>
                <span className={`w-2 h-2 rounded-full ${sys.pulse} animate-pulse shrink-0`}></span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 4. MAIN CENTRAL INCOMING ORDERS CONTROL DESK TABLE */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex flex-col sm:flex-row justify-between sm:items-center gap-2">
          <span>Global Incoming Order Fulfillment System</span>
          <span className="text-[10px] bg-indigo-600 text-white font-black px-2 py-0.5 rounded tracking-normal self-start sm:self-auto">ADMIN PANEL CONSOLE</span>
        </div>
        
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs font-medium min-w-175 sm:min-w-full">
            <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 font-black uppercase border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Reference ID</th>
                <th className="p-4">Account Entity</th>
                <th className="p-4">Channel Origin</th>
                <th className="p-4">Net Gross Bill</th>
                <th className="p-4">Fulfillment Status</th>
                <th className="p-4 text-center">Administrative Override Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {orders.map((order, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                  {/* ID */}
                  <td className="p-4 font-mono font-black text-indigo-600 dark:text-indigo-400 whitespace-nowrap">{order.id}</td>
                  
                  {/* Account / Date */}
                  <td className="p-4">
                    <p className="font-black text-slate-900 dark:text-white whitespace-nowrap">{order.account}</p>
                    <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">{order.date}</span>
                  </td>
                  
                  {/* Channel Origin */}
                  <td className="p-4 whitespace-nowrap">
                    {order.type === 'B2B Partner' ? (
                      <span 
                        className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border inline-block"
                        style={{
                          backgroundColor: 'rgba(147, 51, 234, 0.15)',
                          color: '#c084fc',
                          borderColor: 'rgba(147, 51, 234, 0.4)'
                        }}
                      >
                        {order.type}
                      </span>
                    ) : (
                      <span 
                        className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border inline-block"
                        style={{
                          backgroundColor: 'rgba(59, 130, 246, 0.15)',
                          color: '#60a5fa',
                          borderColor: 'rgba(59, 130, 246, 0.4)'
                        }}
                      >
                        {order.type}
                      </span>
                    )}
                  </td>
                  
              {/* 🔍 NET GROSS BILL VALUE BLOCK WITH FULL DARK MODE VISIBILITY FIX */}
<td className="p-4">
  <span 
    className="text-sm font-black tracking-wide whitespace-nowrap inline-block"
    style={{ color: '#34d399' }} // Direct inline high-contrast emerald green color override
  >
    ₹{order.amount}
  </span>
</td>
                  {/* Fulfillment Status */}
                  <td className="p-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      order.status === 'Delivered' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60' :
                      order.status === 'Dispatched' ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/60' :
                      'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/60'
                    }`}>
                      ● {order.status}
                    </span>
                  </td>
                  
                  {/* Administrative Actions */}
                  <td className="p-4 text-center whitespace-nowrap">
                    {order.status === 'Pending' ? (
                      <div className="flex items-center justify-center gap-2 max-w-55 mx-auto">
                        <button 
                          onClick={() => updateOrderStatus(order.id, 'Dispatched')}
                          className="px-2.5 py-1.5 bg-blue-600 text-white font-black text-[10px] uppercase rounded-xl hover:bg-blue-700 transition active:scale-95 flex items-center gap-1 shrink-0"
                        >
                          <ArrowRight size={10}/> Dispatch Consignment
                        </button>
                        <button 
                          onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition border border-transparent hover:border-rose-200 shrink-0"
                        >
                          <XCircle size={14}/>
                        </button>
                      </div>
                    ) : order.status === 'Dispatched' ? (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Delivered')}
                        className="px-3 py-1.5 bg-emerald-600 text-white font-black text-[10px] uppercase rounded-xl hover:bg-emerald-700 transition active:scale-95 flex items-center gap-1 mx-auto"
                      >
                        <CheckCircle2 size={10}/> Complete Delivery
                      </button>
                    ) : (
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-wider flex items-center justify-center gap-1">
                        <CheckCircle2 size={12} className="text-emerald-500"/> Order Fulfilled
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}