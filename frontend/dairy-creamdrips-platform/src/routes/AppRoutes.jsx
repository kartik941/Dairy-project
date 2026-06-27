import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';

// Pages Placeholder
import Home from '../pages/Home';
import Products from '../pages/Products';
import CreamDrips from '../pages/CreamDrips';
import Login from '../pages/Login';
import {AdminDashboard} from '../pages/AdminDashboard';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* 1. PUBLIC ROUTES (Sab ke liye visible hain) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/creamdrips" element={<CreamDrips />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<div>Register Page</div>} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>

        {/* 2. ADMIN PROTECTED ROUTES (Sirf admin dekh sake) */}
        {/* Baad me jab dost auth api banayega tab yahan Guard lagayenge */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="inventory" element={<div>Inventory Table Component</div>} />
          <Route path="users" element={<div>User Management Component</div>} />
          <Route path="reports" element={<div>Reports & Analytics Charts</div>} />
        </Route>

        {/* 404 Page Not Found */}
        <Route path="*" element={<div className="h-screen flex items-center justify-center text-xl font-bold">404 - Page Not Found</div>} />

      </Routes>
    </BrowserRouter>
  );
}