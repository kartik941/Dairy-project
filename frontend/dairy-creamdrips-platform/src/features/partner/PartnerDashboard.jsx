import React, { useState } from 'react';
import { Layers, FileText, ShoppingCart, TrendingUp, CheckCircle, ArrowRight, Download, Building } from 'lucide-react';

export default function PartnerDashboard() {
  const [activeTab, setActiveTab] = useState('bulk');
  
  // Dynamic B2B Premium Catalog States matching business rules
  const [catalog, setCatalog] = useState([
    { id: 'p1', name: 'Premium Farm Milk (Bulk)', normalPrice: 65, partnerPrice: 55, unit: 'Litre', qty: 0 },
    { id: 'p2', name: 'Bawa Special Paneer (Block)', normalPrice: 320, partnerPrice: 280, unit: 'KG', qty: 0 },
    { id: 'p3', name: 'CreamDrips Commercial Mix', normalPrice: 450, partnerPrice: 390, unit: 'Tubs', qty: 0 },
    { id: 'p4', name: 'Pure Cow Ghee (Tins)', normalPrice: 650, partnerPrice: 590, unit: 'Litre', qty: 0 }
  ]);

  const [invoices] = useState([
    { id: "INV-2026-001", date: "June 15, 2026", amount: 12450, status: "Paid" },
    { id: "INV-2026-002", date: "June 22, 2026", amount: 8900, status: "Pending Settlement" }
  ]);

  // Handler to alter bulk line rows quantities
  const handleQtyChange = (id, val) => {
    setCatalog(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(0, parseInt(val) || 0) } : item
    ));
  };

  const totalBulkBill = catalog.reduce((acc, item) => acc + (item.qty * item.partnerPrice), 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* 1. TOP BUSINESS TIER HEADER BANNER */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 dark:from-slate-950 dark:to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <Building className="text-blue-400" size={18} />
            <span className="text-xs font-black uppercase tracking-widest text-blue-400">B2B Registered Account</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">Harman Bawa Commercial Portal</h2>
          <p className="text-xs text-slate-400 max-w-xl">Exclusive customized rates engine active for regular campus inventory requests and direct supply orders.</p>
        </div>
        
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-right shrink-0 backdrop-blur-md">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-wider">Partner Status Tier</p>
          <p className="text-lg font-black text-amber-400 tracking-wide flex items-center gap-1.5 justify-end">
            ★ Gold Distributor
          </p>
        </div>
      </div>

      {/* 2. TAB CONTROLS NAVIGATION MATRIX */}
      <div className="flex border-b dark:border-slate-800 gap-2 overflow-x-auto pb-1">
        <button 
          onClick={() => setActiveTab('bulk')}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wider transition-all rounded-t-xl border-b-2 ${
            activeTab === 'bulk' 
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/30 dark:bg-blue-950/20' 
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          <Layers size={14} /> Bulk Matrix Sheet
        </button>
        <button 
          onClick={() => setActiveTab('catalog')}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wider transition-all rounded-t-xl border-b-2 ${
            activeTab === 'catalog' 
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/30 dark:bg-blue-950/20' 
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          <TrendingUp size={14} /> Contract Pricing Tier
        </button>
        <button 
          onClick={() => setActiveTab('ledger')}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wider transition-all rounded-t-xl border-b-2 ${
            activeTab === 'ledger' 
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/30 dark:bg-blue-950/20' 
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          <FileText size={14} /> Invoices & Ledger
        </button>
      </div>

      {/* ==========================================
         3. DYNAMIC CONTENT VIEWS SYSTEM
         ========================================== */}
      
      {/* TAB A: BULK MATRIX SHEET */}
      {activeTab === 'bulk' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-in fade-in duration-300">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Fast Wholesale Order Input</h3>
              <span className="text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded border dark:border-blue-900">Custom B2B Grid</span>
            </div>
            
            <div className="divide-y dark:divide-slate-800">
              {catalog.map(item => (
                <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <div className="space-y-0.5">
                    <p className="text-sm font-black text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-xs text-slate-400">Contract Rate: <span className="text-blue-600 dark:text-blue-400 font-black">₹{item.partnerPrice}</span> / {item.unit} <span className="line-through text-[10px] text-slate-500 ml-1">₹{item.normalPrice}</span></p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      min="0"
                      placeholder="0"
                      value={item.qty || ''}
                      onChange={(e) => handleQtyChange(item.id, e.target.value)}
                      className="w-24 p-2 rounded-xl text-center font-black text-xs border bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                    <span className="text-xs font-bold text-slate-400 min-w-[40px]">{item.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SIDE DISPATCH SUMMARY ACCREDITATION */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-6 sticky top-6">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2 border-b dark:border-slate-800 pb-3 uppercase tracking-wider">
              <ShoppingCart className="text-blue-600" size={16} /> Commercial Invoice
            </h3>
            
            <div className="space-y-3 max-h-[180px] overflow-y-auto">
              {catalog.filter(i => i.qty > 0).length === 0 ? (
                <p className="text-xs text-slate-400 font-medium text-center py-4">Enter quantities in the matrix sheet to generate wholesale bill.</p>
              ) : (
                catalog.filter(i => i.qty > 0).map(item => (
                  <div key={item.id} className="flex justify-between items-center text-xs">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{item.name} <span className="text-blue-500 font-black">×{item.qty}</span></p>
                    <p className="font-black text-slate-900 dark:text-white">₹{item.qty * item.partnerPrice}</p>
                  </div>
                ))
              )}
            </div>

            <div className="border-t dark:border-slate-800 pt-4 flex justify-between items-center text-xs font-black">
              <span className="text-slate-500">Net Corporate Value</span>
              <span className="text-blue-600 dark:text-blue-400 text-lg">₹{totalBulkBill}</span>
            </div>

            <button 
              disabled={totalBulkBill === 0}
              className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-blue-600 transition flex items-center justify-center gap-2 text-xs uppercase tracking-wider active:scale-95 disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400"
            >
              Dispatch Wholesale Order <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* TAB B: CORPORATE TIER CATALOG */}
      {activeTab === 'catalog' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-300">
          {catalog.map(item => {
            const savings = item.normalPrice - item.partnerPrice;
            return (
              <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm text-center space-y-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mx-auto font-black text-sm">
                  {item.unit}
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 dark:text-white tracking-tight">{item.name}</h4>
                  <p className="text-[10px] text-emerald-500 font-black mt-0.5">💰 Save ₹{savings} per unit</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border dark:border-slate-800/60">
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Partner Locked Price</p>
                  <p className="text-base font-black text-slate-900 dark:text-white">₹{item.partnerPrice}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB C: INVOICE LEDGER */}
      {activeTab === 'ledger' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm animate-in fade-in duration-300">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b dark:border-slate-800 text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
            Account Statement Ledger
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-slate-50/50 dark:bg-slate-950 text-slate-400 font-black uppercase border-b dark:border-slate-800">
                <tr>
                  <th className="p-4">Invoice Reference</th>
                  <th className="p-4">Billing Date</th>
                  <th className="p-4">Total Amount</th>
                  <th className="p-4">Settlement Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {invoices.map((inv, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                    <td className="p-4 font-mono font-bold text-blue-600 dark:text-blue-400">{inv.id}</td>
                    <td className="p-4 text-slate-500 dark:text-slate-400">{inv.date}</td>
                    <td className="p-4 font-black text-slate-900 dark:text-white">₹{inv.amount}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                        inv.status === 'Paid' 
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' 
                          : 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400'
                      }`}>
                        ● {inv.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-blue-600 dark:text-blue-400 p-1.5 rounded-lg border dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 transition">
                        <Download size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}