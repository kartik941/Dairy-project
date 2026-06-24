import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS, MOCK_ICE_CREAMS } from '../utils/mockData';
import { Star, ShoppingCart, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-20">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-linear-to-r from-blue-50 to-indigo-100 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl space-y-6 text-center md:text-left">
          <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            100% Pure & Fresh
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            Everyday Dairy Freshness, Delivered.
          </h1>
          <p className="text-lg text-slate-600">
            Get high-quality organic milk, butter, ghee, and artisan ice creams directly from our farms to your doorstep.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link to="/products" className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-medium shadow-lg shadow-blue-200 hover:bg-blue-700 transition flex items-center gap-2">
              Explore Store <ShoppingCart size={20} />
            </Link>
            <Link to="/creamdrips" className="bg-white text-slate-800 border border-slate-200 px-8 py-3.5 rounded-xl font-medium hover:bg-slate-50 transition">
              Order Ice Cream 🍦
            </Link>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img 
            src="https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?w=600" 
            alt="Dairy Fresh Items" 
            className="w-full max-w-sm md:max-w-md h-auto rounded-2xl object-cover mix-blend-multiply"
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
          <Link to="/products" className="text-blue-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            See All <ArrowRight size={18} />
          </Link>
        </div>

        {/* Responsive Grid Setup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="h-56 overflow-hidden relative bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                  {product.unit}
                </span>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition">{product.name}</h3>
                  <div className="flex items-center gap-1 text-amber-500 text-sm font-semibold">
                    <Star size={16} fill="currentColor" /> {product.rating}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                  <span className="text-2xl font-black text-slate-900">₹{product.price}</span>
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CREAMDRIPS QUICK SECTION (Vibrant Theme Switch) */}
      <section className="bg-linear-to-r from-pink-50 via-rose-50 to-amber-50 rounded-3xl p-8 md:p-12 border border-pink-100/50 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-pink-600 text-3xl font-serif">CreamDrips Corner 🍦</span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Dive Into Heaven's Best Drips!
          </h2>
          <p className="text-slate-600">
            Slow-churned, rich gelato and gourmet flavors designed to melt perfectly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_ICE_CREAMS.map((iceCream) => (
            <div key={iceCream.id} className="bg-white/70 backdrop-blur-md border border-pink-100 rounded-2xl p-4 space-y-4 shadow-sm hover:-translate-y-1 transition duration-300">
              <div className="h-48 rounded-xl overflow-hidden relative">
                <img src={iceCream.image} alt={iceCream.name} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 bg-pink-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase">
                  {iceCream.tag}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800">{iceCream.name}</h4>
                  <p className="text-pink-600 font-extrabold text-lg">₹{iceCream.price}</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-pink-500 hover:bg-pink-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-pink-200 transition">
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link to="/creamdrips" className="inline-flex items-center gap-2 bg-pink-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-pink-700 shadow-lg shadow-pink-100 transition">
            Enter Full CreamDrips Gallery <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}