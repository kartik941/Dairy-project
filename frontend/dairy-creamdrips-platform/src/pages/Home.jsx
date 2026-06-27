import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS, MOCK_ICE_CREAMS } from '../utils/mockData';
import { Star, ShoppingCart, ArrowRight, Check } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Home() {
  const [localCart, setLocalCart] = useState([]);

  useEffect(() => {
    setLocalCart(JSON.parse(localStorage.getItem('dairy_cart')) || []);
    const handleSync = () => {
      setLocalCart(JSON.parse(localStorage.getItem('dairy_cart')) || []);
    };
    window.addEventListener('cart_updated', handleSync);
    return () => window.removeEventListener('cart_updated', handleSync);
  }, []);

  const handleAddToCart = (product) => {
    const currentCart = JSON.parse(localStorage.getItem('dairy_cart')) || [];
    const existingItemIndex = currentCart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('dairy_cart', JSON.stringify(currentCart));
    setLocalCart(currentCart);
    window.dispatchEvent(new Event('cart_updated'));
    toast.success(`${product.name} added to cart! 🥛`);
  };

  const getItemCount = (productId) => {
    const found = localCart.find(item => item.id === productId);
    return found ? found.quantity : 0;
  };

  return (
    <div className="space-y-20">
      
      {/* 🔥 1. HERO BANNER SECTION (Fixed Size, Transparent Box with Floating Animated Gradient Background) */}
      <section className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden py-10 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 hover:shadow-xl group">
        
        {/* Smooth CSS Gradient Animation Layer Backdrop */}
        <div className="absolute inset-0 z-0 bg-gradient-to-tr from-blue-50/70 via-indigo-50/40 to-pink-50/50 bg-[size:400%_400%] animate-gradient-slow" />

        {/* Content Column */}
        <div className="relative z-10 max-w-md space-y-5 text-center md:text-left">
          <span className="inline-block bg-blue-600/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm animate-pulse">
            100% Pure & Fresh
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
            Everyday Dairy <br />
            Freshness, Delivered.
          </h1>
          <p className="text-sm md:text-base text-slate-600 font-medium max-w-sm leading-relaxed">
            Get high-quality organic milk, butter, ghee, and artisan ice creams directly from our farms to your doorstep.
          </p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-1">
            <Link 
              to="/products" 
              className="bg-blue-600 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md shadow-blue-100 hover:bg-slate-950 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-1.5"
            >
              Explore Store <ShoppingCart size={15} />
            </Link>
            <Link 
              to="/creamdrips" 
              className="bg-white text-slate-800 border border-slate-200 text-xs font-bold px-6 py-3 rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-sm"
            >
              Order Ice Cream 🍦
            </Link>
          </div>
        </div>

        {/* Side Image (Compact Sizing with Zoom effect) */}
        <div className="relative z-10 w-full md:w-2/5 max-w-[280px] md:max-w-[320px] h-64 md:h-80 rounded-2xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500 bg-slate-50 border border-white/60">
          <img 
            src="https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?w=600" 
            alt="Dairy Fresh Items" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </section>

      {/* 2. FEATURED DAIRY PRODUCTS */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Featured Dairy Farm Essentials</h2>
            <p className="text-slate-500">Pure, organic, and processed with strict hygiene control.</p>
          </div>
          <Link to="/products" className="text-blue-600 font-semibold flex items-center gap-1 hover:gap-3 transition-all duration-300 hover:text-slate-900">
            See All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PRODUCTS.map((product) => {
            const count = getItemCount(product.id);
            return (
              <div key={product.id} className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 ease-in-out group">
                <div className="h-56 overflow-hidden relative bg-slate-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {count > 0 && (
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-xl shadow-md flex items-center gap-1">
                      <Check size={12} strokeWidth={3} /> Added x{count}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                    {product.unit}
                  </span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors duration-300">{product.name}</h3>
                    <div className="flex items-center gap-1 text-amber-500 text-sm font-semibold">
                      <Star size={16} fill="currentColor" /> {product.rating}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                    <span className="text-2xl font-black text-slate-900">₹{product.price}</span>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="px-5 py-2.5 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-blue-600 active:scale-95 transition-all duration-300 shadow-md"
                    >
                      {count > 0 ? `Add More (${count})` : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

     {/* 3. CREAMDRIPS QUICK SECTION (Fully Optimized for Dark Theme Visibility) */}
<section className="bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 rounded-3xl p-8 md:p-12 border border-pink-100/50 space-y-8 hover:shadow-md transition-shadow duration-300">
  <div className="text-center max-w-xl mx-auto space-y-3">
    <span className="text-pink-600 text-3xl font-serif inline-block hover:scale-110 transition-transform">CreamDrips Corner 🍦</span>
    <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
      Dive Into Heaven's Best Drips!
    </h2>
    <p className="text-slate-600">
      Slow-churned, rich gelato and gourmet flavors designed to melt perfectly.
    </p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {MOCK_ICE_CREAMS.map((iceCream) => {
      const count = getItemCount(iceCream.id);
      return (
        /* 🔥 FIXED: Added dark:bg-slate-900/80 and text alignment colors to handle dynamic mode swapping */
        <div key={iceCream.id} className="bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-pink-100 dark:border-pink-950/40 rounded-2xl p-4 space-y-4 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
          <div className="h-48 rounded-xl overflow-hidden relative">
            <img src={iceCream.image} alt={iceCream.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <span className="absolute top-2 left-2 bg-pink-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase">
              {iceCream.tag}
            </span>
            {count > 0 && (
              <span className="absolute top-2 right-2 bg-pink-600 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                x{count}
              </span>
            )}
          </div>
          <div className="flex justify-between items-center">
            <div>
              {/* Dynamic text adjustment inside dark mode */}
              <h4 className="font-bold text-slate-800 dark:text-slate-200 transition-colors duration-300 group-hover:text-pink-500">{iceCream.name}</h4>
              <p className="text-pink-600 dark:text-pink-400 font-extrabold text-lg">₹{iceCream.price}</p>
            </div>
            <button 
              onClick={() => handleAddToCart(iceCream)}
              className="w-10 h-10 rounded-full bg-pink-500 hover:bg-slate-900 dark:hover:bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-md hover:shadow-lg active:scale-90 transition-all duration-300"
            >
              +
            </button>
          </div>
        </div>
      );
    })}
  </div>

  <div className="text-center pt-4">
    <Link to="/creamdrips" className="inline-flex items-center gap-2 bg-pink-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-slate-900 dark:hover:bg-blue-600 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300">
      Enter Full CreamDrips Gallery <ArrowRight size={18} />
    </Link>
  </div>
</section>

    </div>
  );
}