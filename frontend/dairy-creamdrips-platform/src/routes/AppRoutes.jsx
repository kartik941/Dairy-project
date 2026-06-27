import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';

// Pages
import Home from '../pages/Home';
import Products from '../pages/Products';
import CreamDrips from '../pages/CreamDrips';
import Login from '../pages/Login';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Register from '../pages/Register';
import Profile from '../pages/Profile';

//feature
// ❌ PURANA ACCIDENT PATH: import PartnerDashboard from './features/partner/PartnerDashboard';
//  SAHI DIRECTORY PATCH OVERRIDE:
import PartnerDashboard from '../features/partner/PartnerDashboard';
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* 1. PUBLIC ROUTES (Is group ke andar jo bhi aayega, sabpe NAV BAR dikhega) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/creamdrips" element={<CreamDrips />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/register" element={<Register />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/partner/dashboard" element={<PartnerDashboard />} />

        </Route>

        {/* 404 Page Not Found */}
        <Route path="*" element={<div className="h-screen flex items-center justify-center text-xl font-bold">404 - Page Not Found</div>} />

      </Routes>
    </BrowserRouter>
  );
}