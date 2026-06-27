import React, { useState, useEffect } from 'react';
import { MOCK_PRODUCTS } from '../utils/mockData';
import { Search, SlidersHorizontal, ShoppingCart, Star, Check } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Products() {
  // Search aur category filters ki state management
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  
  // Local state taaki cart update hote hi quantities card par instant refresh ho sakein
  const [localCart, setLocalCart] = useState([]);

  // Load active local cart entries on mount
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('dairy_cart')) || [];
    setLocalCart(data);
    
    // Listening if cart changes from anywhere else
    const handleSync = () => {
      setLocalCart(JSON.parse(localStorage.getItem('dairy_cart')) || []);
    };
    window.addEventListener('cart_updated', handleSync);
    return () => window.removeEventListener('cart_updated', handleSync);
  }, []);

  // Categories list extract karna static mock data se
  const categories = ['All', 'Dairy', 'CreamDrips'];

  // 🔥 UPDATED: Dynamic Add to Cart handler with Object Storage & Sync Counter Logic
  const handleAddToCart = (product) => {
    const currentCart = JSON.parse(localStorage.getItem('dairy_cart')) || [];
    
    // Check if product already exists inside active stack
    const existingItemIndex = currentCart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
      // Item mil gaya, toh quantity increment karo
      currentCart[existingItemIndex].quantity += 1;
    } else {
      // Naya item hai, quantity initialize karo
      currentCart.push({ ...product, quantity: 1 });
    }

    // Save back to browser storage layer
    localStorage.setItem('dairy_cart', JSON.stringify(currentCart));
    setLocalCart(currentCart); // Update local component state
    
    // Navbar components badge trigger count handler
    window.dispatchEvent(new Event('cart_updated'));
    toast.success(`${product.name} added to cart! 🥛`);
  };

  // Helper function to find active counter count for individual item card visualizer
  const getItemCountInCart = (productId) => {
    const found = localCart.find(item => item.id === productId);
    return found ? found.quantity : 0;
  };

  // Filter and Sort Logic handler
  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default state
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Page Title Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Our Fresh Catalog</h1>
        <p className="text-slate-500 text-sm mt-1">Farm fresh organic products and custom premium gelatos.</p>
      </div>

      {/* FILTERS & SEARCH BAR CONTAINER */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* 1. Search Box input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search milk, ghee, paneer, ice creams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition"
          />
        </div>

        {/* 2. Right Filter and Sort Actions */}
        <div className="flex flex-wrap w-full md:w-auto items-center gap-3 justify-end">
          
          {/* Category Tabs filters */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedCategory === cat 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2 bg-white">
            <SlidersHorizontal size={14} className="text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer bg-transparent"
            >
              <option value="default">Sort By: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated ⭐</option>
            </select>
          </div>

        </div>
      </div>

      {/* PRODUCTS DISPLAY GRID */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const currentItemCount = getItemCountInCart(product.id);
            return (
              <div key={product.id} className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group">
                <div className="h-60 overflow-hidden relative bg-slate-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  
                  {/* Dynamic Item Counter Badge Over Image Layer */}
                  {currentItemCount > 0 && (
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-xl shadow-md flex items-center gap-1 animate-in zoom-in-50">
                      <Check size={12} strokeWidth={3} /> Added x{currentItemCount}
                    </span>
                  )}

                  {product.unit && (
                    <span className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                      Pack: {product.unit}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                    {product.category}
                  </span>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-500 text-sm font-bold shrink-0">
                      <Star size={15} fill="currentColor" /> {product.rating}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <div className="flex flex-col">
                      <span className="text-2xl font-black text-slate-900">₹{product.price}</span>
                      <span className="text-[10px] text-slate-400 font-medium">Inclusive of all taxes</span>
                    </div>
                    
                    {/* 🔥 FIXED BUTTON: Passes complete product structural entity object now */}
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 ${
                        currentItemCount > 0 
                          ? 'bg-slate-900 text-white hover:bg-blue-600' 
                          : 'bg-blue-600 text-white hover:bg-slate-900 shadow-blue-100'
                      }`}
                    >
                      <ShoppingCart size={14} /> 
                      {currentItemCount > 0 ? `Add More (${currentItemCount})` : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-dashed rounded-3xl space-y-2">
          <p className="text-slate-400 font-medium">No fresh products found matching your active criteria.</p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSortBy('default'); }}
            className="text-sm text-blue-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

    </div>
  );
}