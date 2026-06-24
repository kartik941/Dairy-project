import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, IceCream, Milk } from 'lucide-react';

export default function PublicLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Active link highlighter helper
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/', label: 'Home', icon: Milk },
    { to: '/products', label: 'Products', icon: Milk },
    { to: '/creamdrips', label: 'CreamDrips 🍦', icon: IceCream },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-pink-200">
      
      {/* GLOBAL NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-2xl font-black tracking-tight text-blue-600">
              <span className="bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text text-transparent">
                DairyDrips
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8 font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-2 text-sm transition-colors duration-200 ${
                    isActive(link.to) ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                  {/* Active bottom line indicator */}
                  {isActive(link.to) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/cart" className="relative p-2.5 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-full transition">
                <ShoppingCart size={22} />
                <span className="absolute top-1 right-1 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>
              <Link to="/login" className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-600 shadow-sm transition duration-200">
                <User size={16} /> Login
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <Link to="/cart" className="relative p-2 text-slate-600">
                <ShoppingCart size={22} />
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium ${
                  isActive(link.to) ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-slate-900 text-white py-3 rounded-xl font-medium"
              >
                Login Account
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Dynamic Body Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Outlet />
      </main>

      {/* Premium Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-white font-bold text-lg">DairyDrips Platform</p>
          <p className="text-sm">Fresh Dairy & Artisan Ice Creams Specification UI (v1.0)</p>
          <p className="text-xs text-slate-500">© 2026 Harman Bawa. Crafted for Ultimate Performance.</p>
        </div>
      </footer>

    </div>
  );
}