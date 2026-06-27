import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, LogOut } from 'lucide-react';

export default function PublicLayout() {
  const [isOpen, setIsOpen] = useState(false); // Mobile sidebar toggle state
  const location = useLocation();
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  
  // STEP 2: Cart live counter state handler
  const [cartCount, setCartCount] = useState(0);

  // 🔥 DARK MODE STATE & LOGIC (Baki code ko touch kiye bina safely added)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Helper function to sum total items quantity inside localStorage
  const updateCartBadge = () => {
    const cart = JSON.parse(localStorage.getItem('dairy_cart')) || [];
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    setCartCount(totalItems);
  };

  useEffect(() => {
    const user = localStorage.getItem('user_session');
    if (user) {
      setIsLoggedIn(true);
      setUserName(JSON.parse(user).fullName || 'User');
    } else {
      setIsLoggedIn(false);
    }
    setIsOpen(false); // Page change hote hi mobile menu automatic close ho jaye
    
    // Initial badge update on component mount
    updateCartBadge();

    // Listening if storage updates via "cart_updated" custom window trigger event
    window.addEventListener('cart_updated', updateCartBadge);
    return () => window.removeEventListener('cart_updated', updateCartBadge);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('user_session');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      {/* GLOBAL NAVBAR CONTAINER */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* 1. Brand Logo */}
            <Link to="/" className="text-2xl font-black tracking-tight text-blue-600 shrink-0">
              Dairy<span className="text-pink-500">Drips</span>
            </Link>

            {/* 2. DESKTOP LINKS */}
            <div className="hidden md:flex items-center space-x-8 font-medium">
              <Link to="/" className={`text-sm transition-colors duration-200 ${location.pathname === '/' ? 'text-blue-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'}`}>Home</Link>
              <Link to="/products" className={`text-sm transition-colors duration-200 ${location.pathname === '/products' ? 'text-blue-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'}`}>Products</Link>
              <Link to="/creamdrips" className={`text-sm transition-colors duration-200 ${location.pathname === '/creamdrips' ? 'text-blue-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'}`}>CreamDrips 🍦</Link>
              {isLoggedIn && (
                <Link to="/profile" className={`text-sm transition-colors duration-200 ${location.pathname === '/profile' ? 'text-blue-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'}`}>My Profile 👤</Link>
              )}
            </div>

            {/* 3. DESKTOP RIGHT ACTIONS */}
            <div className="hidden md:flex items-center space-x-4">
              
              {/* 🔥 FIXED: Dark Mode Toggle Button for Desktop */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition-all duration-200 text-lg cursor-pointer"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? '🌙' : '☀️'}
              </button>

              {/* Dynamic Badge Count Linked on Desktop view */}
              <Link to="/cart" className="relative p-2.5 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in-50">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Hi, {userName}!</span>
                  <button onClick={handleLogout} className="flex items-center gap-2 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/40 active:scale-95 transition-all duration-200">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center gap-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white transition-all duration-200 active:scale-95">
                  <User size={16} /> Login
                </Link>
              )}
            </div>

            {/* 4. MOBILE HAMBURGER BUTTON */}
            <div className="flex md:hidden items-center gap-2">
              
              {/* 🔥 FIXED: Dark Mode Toggle Button for Mobile view */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                className="p-2 text-slate-600 dark:text-slate-300 text-lg active:scale-90 transition-transform"
              >
                {isDarkMode ? '🌙' : '☀️'}
              </button>

              {/* Dynamic Badge Count Linked on Mobile view header */}
              <Link to="/cart" className="relative p-2 text-slate-600 dark:text-slate-400">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>

        {/* 5. MOBILE DROPDOWN PANEL */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-4 py-4 space-y-3 shadow-inner transition-colors duration-300">
            <Link to="/" className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${location.pathname === '/' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>Home</Link>
            <Link to="/products" className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${location.pathname === '/products' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>Products</Link>
            <Link to="/creamdrips" className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${location.pathname === '/creamdrips' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>CreamDrips 🍦</Link>
            
            {isLoggedIn && (
              <Link to="/profile" className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${location.pathname === '/profile' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>My Profile 👤</Link>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              {isLoggedIn ? (
                <div className="space-y-3">
                  <div className="px-4 text-sm font-bold text-slate-700 dark:text-slate-300">Logged in as: {userName}</div>
                  <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 py-3 rounded-xl font-medium text-sm hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" className="block w-full text-center bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 py-3 rounded-xl font-medium text-sm hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors">
                  Login / Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* DYNAMIC CONTENT WRAPPER */}
      <main className="grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs border-t border-slate-800 dark:border-slate-950 transition-colors duration-300">
        © 2026 DairyDrips Platform. All rights reserved.
      </footer>
    </div>
  );
}