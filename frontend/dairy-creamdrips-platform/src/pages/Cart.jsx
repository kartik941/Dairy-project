import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { toast } from 'react-toastify'; // Page 2 requirement

export default function Cart() {
  // Static state structure for testing cart functionality before Redux setup
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Organic Full Cream Milk', price: 66, quantity: 2, unit: '1L', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500' },
    { id: 2, name: 'Premium Cow Ghee', price: 650, quantity: 1, unit: '1L', image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500' },
    { id: 101, name: 'Berry Blast Drip 🍦', price: 149, quantity: 1, unit: 'Scoop', image: 'https://images.unsplash.com/photo-1501443769991-63b0327be99d?w=500' }
  ]);

  // 1. Quantity Increment Handler
  const incrementQuantity = (id) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // 2. Quantity Decrement Handler
  const decrementQuantity = (id) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id && item.quantity > 1 
          ? { ...item, quantity: item.quantity - 1 } 
          : item
      )
    );
  };

  // 3. Remove Item Handler
  const removeItem = (id, name) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    toast.error(`${name} removed from cart!`);
  };

  // 4. Calculations (Page 4 Section 6 Spec)
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryCharges = subtotal > 500 || subtotal === 0 ? 0 : 40; // Free delivery over ₹500
  const gstTax = Math.round(subtotal * 0.05); // 5% GST on Dairy/Food
  const totalAmount = subtotal + deliveryCharges + gstTax;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Shopping Cart</h1>
        <p className="text-slate-500 text-sm mt-1">Review your fresh selections before final checkout.</p>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT: PRODUCT LIST CONTAINER (Spec Page 4) */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:shadow-md transition duration-200"
              >
                {/* Image & Title block */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-20 h-20 rounded-xl object-cover bg-slate-50 border shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-slate-800 text-base sm:text-lg">{item.name}</h3>
                    <p className="text-xs text-slate-400 font-medium">Pack/Size: {item.unit}</p>
                    <p className="text-sm font-black text-slate-900 mt-1">₹{item.price}</p>
                  </div>
                </div>

                {/* QUANTITY CONTROLS (Spec Page 4 Requirement) */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-8 border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-xl">
                    <button 
                      onClick={() => decrementQuantity(item.id)}
                      className="p-1.5 bg-white rounded-lg text-slate-700 hover:bg-slate-200 transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-slate-800 text-sm w-6 text-center">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => incrementQuantity(item.id)}
                      className="p-1.5 bg-white rounded-lg text-slate-700 hover:bg-slate-200 transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Individual Item Subtotal & Delete */}
                  <div className="flex items-center gap-4">
                    <span className="font-black text-slate-900 text-base w-20 text-right">
                      ₹{item.price * item.quantity}
                    </span>
                    <button 
                      onClick={() => removeItem(item.id, item.name)}
                      className="text-slate-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* RIGHT: PRICE SUMMARY CONTAINER (Spec Page 4) */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 sticky top-28">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-3">Bill Summary</h2>
            
            <div className="space-y-3 text-sm font-medium text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-slate-900 font-bold">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Partner Fee</span>
                <span className={deliveryCharges === 0 ? 'text-emerald-600 font-bold' : 'text-slate-900 font-bold'}>
                  {deliveryCharges === 0 ? 'FREE' : `₹${deliveryCharges}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Govt Taxes (GST 5%)</span>
                <span className="text-slate-900 font-bold">₹{gstTax}</span>
              </div>
              
              {subtotal < 500 && (
                <p className="text-[11px] text-amber-600 bg-amber-50 rounded-lg p-2 font-semibold">
                  💡 Shop for ₹{500 - subtotal} more to unlock **FREE Delivery**!
                </p>
              )}
            </div>

            <div className="border-t pt-4 flex justify-between items-center">
              <span className="font-bold text-slate-800">To Pay Amount</span>
              <span className="text-2xl font-black text-slate-900">₹{totalAmount}</span>
            </div>

            {/* Checkout CTA button */}
            <button 
              onClick={() => toast.info('Proceeding to Address & Payment Gateways... 🚀')}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-slate-900 transition duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>

        </div>
      ) : (
        /* Empty Cart Fallback UI View */
        <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl space-y-4 max-w-md mx-auto shadow-sm">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag size={28} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-800">Your cart is empty</h3>
            <p className="text-sm text-slate-400">Add fresh dairy or delicious ice creams to get started.</p>
          </div>
          <Link to="/products" className="inline-block bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition">
            Shop Fresh Items
          </Link>
        </div>
      )}

    </div>
  );
}