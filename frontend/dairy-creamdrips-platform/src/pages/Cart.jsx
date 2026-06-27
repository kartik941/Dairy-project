import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, Clock } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('dairy_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    } else {
      setCartItems([
        { id: 1, name: 'Bawa Special Paneer', price: 150, quantity: 2 },
        { id: 2, name: 'CreamDrips Gelato Choco Fudge', price: 120, quantity: 3 }
      ]);
    }
  }, []);

  const updateCart = (updatedItems) => {
    setCartItems(updatedItems);
    localStorage.setItem('dairy_cart', JSON.stringify(updatedItems));
  };

  const handleQuantityChange = (id, amount) => {
    const updated = cartItems.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    });
    updateCart(updated);
  };

  const handleRemoveItem = (id, name) => {
    const filtered = cartItems.filter(item => item.id !== id);
    updateCart(filtered);
    
    toast.error(`🗑️ ${name} removed from basket`, {
      position: "top-right",
      autoClose: 2000
    });
  };

  const totalBill = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-6">
        <div className="w-24 h-24 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-blue-500/30 rounded-3xl flex items-center justify-center mx-auto shadow-md dark:shadow-[0_0_25px_rgba(59,130,246,0.2)] animate-bounce duration-1000">
          <ShoppingBag className="text-blue-600 dark:text-blue-400" size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Your Basket is Empty</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pre-order book karne ke liye items jodiye.</p>
        </div>
        <Link to="/products" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider hover:bg-blue-700 transition">
          <ArrowLeft size={14} /> Start Exploring Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      <div className="flex justify-between items-center border-b dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Pre-Order Basket</h2>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1 flex items-center gap-1">
            <Clock size={12} /> Direct Shop Pickup Flow Active
          </p>
        </div>
        <span className="text-xs font-black bg-blue-600 text-white dark:bg-blue-500/20 dark:text-blue-400 px-3 py-1.5 rounded-xl border border-transparent dark:border-blue-500/30">
          {cartItems.length} Unique Items
        </span>
      </div>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 transition duration-200">
            <div className="text-center sm:text-left space-y-1 grow">
              <h4 className="text-base font-black text-slate-900 dark:text-white">{item.name}</h4>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-bold">₹{item.price} per unit</p>
            </div>

            <div className="flex items-center gap-6 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 p-1 rounded-xl border dark:border-slate-800">
                <button onClick={() => handleQuantityChange(item.id, -1)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700 transition"><Minus size={14} /></button>
                <span className="text-xs font-black px-2 text-slate-900 dark:text-white w-6 text-center">{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, 1)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700 transition"><Plus size={14} /></button>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white min-w-[60px] text-right">₹{item.price * item.quantity}</p>
              <button onClick={() => handleRemoveItem(item.id, item.name)} className="text-slate-400 hover:text-red-500 transition-colors p-2"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left w-full md:w-auto">
          <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Pre-Order Booking Bill</p>
          <div className="flex items-baseline justify-center md:justify-start gap-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">₹{totalBill}</span>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-900/60">No GST • Zero Delivery Fee</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto justify-end">
          <Link to="/products" className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-black text-slate-700 dark:text-slate-200 hover:text-blue-600 bg-white dark:bg-slate-900 border dark:border-slate-800 px-5 py-3 rounded-xl transition active:scale-95 shadow-sm">
            <ArrowLeft size={14} /> Back to Shop
          </Link>
          <button onClick={() => navigate('/checkout')} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 shadow-md">
            Proceed to Pre-Order Book →
          </button>
        </div>
      </div>

    </div>
  );
}