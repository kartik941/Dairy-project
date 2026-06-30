import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, FileText, ShoppingCart, TrendingUp, ArrowRight, Download, Building, Percent, CheckCircle2 } from 'lucide-react';

export default function PartnerDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bulk');
  const [dispatchStatus, setDispatchStatus] = useState({ loading: false, success: false });

  // 🛡️ Route Protection
  useEffect(() => {
    const currentRole = localStorage.getItem('userRole');
    if (currentRole !== 'partner') {
      navigate('/');
    }
  }, [navigate]);
  
  // CreamDrips Branded Commercial Heavy Supply Catalog
  const [catalog, setCatalog] = useState([
    { id: 'cd-b1', name: 'CreamDrips Premium Milk (High-Fat Wholesale)', normalPrice: 75, partnerPrice: 62, unit: 'Cans (20L)', qty: 0 },
    { id: 'cd-b2', name: 'CreamDrips Commercial Artisan Ice Cream Base', normalPrice: 550, partnerPrice: 460, unit: 'Tubs (5L)', qty: 0 },
    { id: 'cd-b3', name: 'Bawa Special Malai Paneer (Bulk Vacuum Blocks)', normalPrice: 340, partnerPrice: 290, unit: 'KG', qty: 0 },
    { id: 'cd-b4', name: 'CreamDrips Fresh Whipping Cream (Café Mix)', normalPrice: 420, partnerPrice: 350, unit: 'Cartons', qty: 0 },
    { id: 'cd-b5', name: 'Pure Cow Ghee (Commercial Tin Pack)', normalPrice: 680, partnerPrice: 610, unit: 'Tins (5L)', qty: 0 }
  ]);

  // 🔥 FIX 1: Initial state is kept empty until a real dispatch action takes place
  const [invoices, setInvoices] = useState([]);

  const handleQtyChange = (id, val) => {
    setCatalog(prev => prev.map(item => {
      if (item.id === id) {
        const sanitizedQty = val === '' ? 0 : parseInt(val, 10);
        return { ...item, qty: isNaN(sanitizedQty) || sanitizedQty < 0 ? 0 : sanitizedQty };
      }
      return item;
    }));
  };

  const totalBulkBill = catalog.reduce((acc, item) => acc + ((Number(item.qty) || 0) * (Number(item.partnerPrice) || 0)), 0);

  // 🔥 FIX 2: Dispatch trigger captures history accurately with active date configurations
  const handleWholesaleDispatch = async () => {
    const activeOrders = catalog.filter(item => item.qty > 0).map(item => ({
      productId: item.id,
      name: item.name,
      quantity: item.qty,
      rate: item.partnerPrice,
      subTotal: item.qty * item.partnerPrice
    }));

    if (activeOrders.length === 0) return;

    setDispatchStatus({ loading: true, success: false });

    // Formatting date sequence tracking
    const currentFormattedDate = new Date().toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const orderPayload = {
      partnerId: localStorage.getItem('partnerIdentity') || "UNKNOWN-B2B",
      orderDate: currentFormattedDate,
      totalAmount: totalBulkBill,
      items: activeOrders,
      paymentMethod: "Credit Ledger Matrix"
    };

    try {
      // Backend integration link configuration point
      await fetch('http://localhost:5000/api/partner/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('partnerToken') || ''}`
        },
        body: JSON.stringify(orderPayload)
      });

      const generatedInvoiceId = `CD-B2B-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newInvoiceItem = {
        id: generatedInvoiceId,
        date: orderPayload.orderDate,
        amount: orderPayload.totalAmount,
        status: "Pending Settlement",
        items: activeOrders
      };

      // Maintaining progressive invoice stack array state
      setInvoices(prev => [newInvoiceItem, ...prev]);
      setDispatchStatus({ loading: false, success: true });
      setCatalog(prev => prev.map(item => ({ ...item, qty: 0 })));

      setTimeout(() => {
        setDispatchStatus({ loading: false, success: false });
        setActiveTab('ledger'); 
      }, 1500);

    } catch (err) {
      // Offline fallback still creates and saves history log smoothly locally
      const generatedInvoiceId = `CD-B2B-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newInvoiceItem = {
        id: generatedInvoiceId,
        date: orderPayload.orderDate,
        amount: orderPayload.totalAmount,
        status: "Pending Settlement",
        items: activeOrders
      };

      setInvoices(prev => [newInvoiceItem, ...prev]);
      setCatalog(prev => prev.map(item => ({ ...item, qty: 0 })));
      setDispatchStatus({ loading: false, success: true });
      
      setTimeout(() => {
        setDispatchStatus({ loading: false, success: false });
        setActiveTab('ledger');
      }, 1500);
    }
  };

  // 🔥 FIX 3: HTML metadata template triggers OS standard file print save operations
// 🔥 DYNAMIC DIRECT DOWNLOAD ENGINE (NO PRINT PREVIEW POPUP)
  const downloadInvoicePDF = (invoice) => {
    // Structural layout schema string creation
    const htmlContent = `
      <html>
        <head>
          <title>Invoice - ${invoice.id}</title>
          <style>
            body { font-family: 'Arial', sans-serif; padding: 40px; color: #0f172a; line-height: 1.5; background: #ffffff; }
            .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
            .logo { font-size: 24px; font-weight: 900; color: #0f172a; }
            .invoice-title { font-size: 18px; font-weight: 900; color: #db2777; text-transform: uppercase; }
            .meta-box { margin-bottom: 30px; font-size: 12px; background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #0f172a; color: white; padding: 12px; font-size: 11px; text-transform: uppercase; text-align: left; }
            td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 12px; font-weight: bold; color: #334155; }
            .total-row { font-size: 15px; font-weight: 900; text-align: right; margin-top: 40px; padding-top: 15px; border-top: 2px dashed #0f172a; color: #db2777; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="logo">DairyDrips <span style="color:#db2777;">CreamDrips</span></div>
              <div style="font-size:10px; color:#64748b; font-weight:bold; margin-top:4px;">B2B Wholesale Consignment Network</div>
            </div>
            <div class="invoice-title">Official Commercial Bill</div>
          </div>
          <div class="meta-box">
            <div><strong>Invoice ID Reference:</strong> ${invoice.id}</div>
            <div><strong>Billing Date & Time:</strong> ${invoice.date}</div>
            <div><strong>Settlement Matrix Status:</strong> ${invoice.status}</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Product Description</th>
                <th>Quantity Ordered</th>
                <th>Wholesale Combined Value</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity} units</td>
                  <td>₹${item.subTotal}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="total-row">Grand Net Value: ₹${invoice.amount}</div>
        </body>
      </html>
    `;

    // 🚀 BLOB BYPASS: Converting string into an immediate clean downloadable file layout
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Creating temporary background anchor layout object trigger
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice_${invoice.id}.html`; // File naming configuration
    document.body.appendChild(link);
    link.click(); // Programmatic force download action trigger
    
    // Garbage collection structural cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* 1. TOP PREMIUM BRANDED BANNER */}
      <div className="bg-linear-to-r from-slate-950 via-purple-950 to-slate-950 text-white p-6 rounded-3xl border border-purple-900/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <Building className="text-pink-400" size={18} />
            <span className="text-xs font-black uppercase tracking-widest text-pink-400">CreamDrips Commercial Network</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">Harman Bawa B2B Distribution Hub</h2>
          <p className="text-xs text-slate-400 max-w-xl">Exclusive wholesale pricing matrix for licensed university campus channels, café franchises, and commercial sweet manufacturers.</p>
        </div>
        <div className="bg-slate-900/90 border border-purple-900/30 p-4 rounded-2xl text-right shrink-0 backdrop-blur-md shadow-lg">
          <p className="text-[10px] font-black text-pink-400 uppercase tracking-wider">Partner Status Tier</p>
          <p className="text-lg font-black text-amber-400 tracking-wide flex items-center gap-1.5 justify-end">★ CreamDrips Elite Distributor</p>
        </div>
      </div>

      {/* 2. TAB CONTROLS */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2 overflow-x-auto pb-1">
        {[
          { id: 'bulk', label: 'Wholesale Dispatch Sheet', icon: <Layers size={14} /> },
          { id: 'catalog', label: 'CreamDrips Locked Pricing', icon: <TrendingUp size={14} /> },
          { id: 'ledger', label: 'B2B Invoices & Credit Ledger', icon: <FileText size={14} /> }
        ].map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wider transition-all rounded-t-xl border-b-2 transform active:scale-95 whitespace-nowrap ${
              activeTab === tab.id 
                ? 'border-pink-500 text-pink-600 dark:text-pink-400 bg-pink-50/40 dark:bg-pink-950/20' 
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* 3. DYNAMIC CONTENT VIEWS SYSTEM */}
      {activeTab === 'bulk' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-in fade-in duration-300">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Heavy Cargo Inventory Order</h3>
              <span className="text-[10px] bg-pink-600 text-white font-black px-2 py-0.5 rounded shadow-sm">CREAMDRIPS B2B GRID</span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {catalog.map(item => (
                <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <div className="space-y-0.5">
                    <p className="text-sm font-black text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Commercial Rate: <span className="text-pink-500 dark:text-pink-400 font-black">₹{item.partnerPrice}</span> / {item.unit} <span className="line-through text-[10px] text-slate-400 ml-2">₹{item.normalPrice}</span></p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      min="0"
                      placeholder="0"
                      value={item.qty || ''}
                      onChange={(e) => handleQtyChange(item.id, e.target.value)}
                      className="w-24 p-2.5 rounded-xl text-center font-black text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-pink-500 outline-none transition-all"
                    />
                    <span className="text-xs font-black text-slate-400 dark:text-slate-500 min-w-12.5">{item.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl shadow-md space-y-6 sticky top-6">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 uppercase tracking-wider"><ShoppingCart className="text-pink-500" size={16} /> Commercial Cargo Bill</h3>
            <div className="space-y-3 max-h-55 overflow-y-auto pr-1">
              {catalog.filter(i => i.qty > 0).length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold text-center py-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">Quantities input kijiye bulk consignment bill generate karne ke liye.</p>
              ) : (
                catalog.filter(i => i.qty > 0).map(item => (
                  <div key={item.id} className="flex justify-between items-center text-xs font-bold bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl">
                    <span className="text-slate-800 dark:text-slate-200 truncate max-w-45">{item.name} <span className="text-pink-500 font-black ml-1">×{item.qty}</span></span>
                    <span className="font-black text-slate-900 dark:text-white shrink-0">₹{item.qty * item.partnerPrice}</span>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex justify-between items-center text-xs font-black">
              <span className="text-slate-500 dark:text-slate-400">Total Contract Value</span>
              <span className="text-pink-500 dark:text-pink-400 text-xl font-black">₹{totalBulkBill}</span>
            </div>
            <button 
              disabled={totalBulkBill === 0 || dispatchStatus.loading}
              onClick={handleWholesaleDispatch}
              className="w-full bg-slate-900 dark:bg-pink-600 text-white font-black py-3.5 rounded-xl hover:bg-pink-700 dark:hover:bg-pink-500 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400"
            >
              {dispatchStatus.loading ? "Sending Packet Logs..." : dispatchStatus.success ? <span className="flex items-center gap-1 text-emerald-400"><CheckCircle2 size={14}/> Order Confirmed!</span> : <span className="flex items-center gap-1">Dispatch Wholesale Consignment <ArrowRight size={14} /></span>}
            </button>
          </div>
        </div>
      )}

      {/* TAB B: LOCKED CATALOG */}
      {activeTab === 'catalog' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-in fade-in duration-300">
          {catalog.map(item => {
            const savings = item.normalPrice - item.partnerPrice;
            return (
              <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm text-center space-y-4 flex flex-col justify-between">
                <div className="w-10 h-10 bg-pink-50 dark:bg-pink-950/30 text-pink-500 dark:text-pink-400 rounded-xl flex items-center justify-center mx-auto font-black text-xs border border-pink-100 dark:border-transparent">B2B</div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-900 dark:text-white tracking-tight leading-snug">{item.name}</h4>
                  <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-black px-2 py-0.5 rounded-md border border-emerald-100 dark:border-transparent"><Percent size={10} /> Saved ₹{savings}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  <p className="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-wider">Locked Price</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white">₹{item.partnerPrice} <span className="text-[10px] text-slate-400 font-bold">/{item.unit.split(' ')[0]}</span></p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB C: INVOICE STATEMENT LEDGER */}
      {activeTab === 'ledger' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm animate-in fade-in duration-300">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Commercial Account Statement / History</div>
          <div className="overflow-x-auto">
            {invoices.length === 0 ? (
              <div className="p-12 text-center text-slate-400 font-bold text-xs">
                No active dispatches found. Complete a bulk matrix entry to log dynamic invoice history parameters.
              </div>
            ) : (
              <table className="w-full text-left text-xs font-medium">
                <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 font-black uppercase border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Invoice Reference</th>
                    <th className="p-4">Billing Date & Time</th>
                    <th className="p-4">Consignment Amount</th>
                    <th className="p-4">Settlement Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {invoices.map((inv, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="p-4 font-mono font-black text-pink-600 dark:text-pink-400">{inv.id}</td>
                      <td className="p-4 text-slate-500 dark:text-slate-400 font-bold">{inv.date}</td>
                      <td className="p-4 font-black text-slate-900 dark:text-white">₹{inv.amount}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                          inv.status === 'Paid' 
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-200 dark:border-transparent' 
                            : 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300 border-amber-200 dark:border-purple-600/30'
                        }`}>
                          ● {inv.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => downloadInvoicePDF(inv)}
                          className="text-pink-500 dark:text-pink-400 p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-pink-50 dark:hover:bg-pink-950/40 transition-all active:scale-95"
                        >
                          <Download size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

    </div>
  );
}