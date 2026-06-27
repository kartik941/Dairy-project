import React, { useState } from 'react';
import { useForm } from 'react-hook-form'; // Form handling framework
import { MapPin, CreditCard, ShoppingBag, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // Notification handler

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // React Hook Form for address validation
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Temporary static total amount calculation logic (simulating data from Cart)
  const orderSummary = {
    itemsCount: 4,
    subtotal: 931,
    gst: 47,
    delivery: 0, // Free delivery because order > ₹500
    total: 978
  };

  // Final Order Place Handler
  const onPlaceOrder = (data) => {
    setIsSubmitting(true);
    
    // Simulating backend API post request delay
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('🎉 Order Placed Successfully! Processing with DairyDrips...');
      alert(`Order Confirmed!\nShipping to: ${data.fullName}, ${data.address}, ${data.city}`);
      navigate('/'); // Order successful redirect to Home
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header and Back navigation button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Secure Checkout</h1>
          <p className="text-slate-500 text-sm mt-1">Provide your delivery details and choose a payment route.</p>
        </div>
        <Link to="/cart" className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-blue-600 transition">
          <ArrowLeft size={16} /> Back to Cart
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT & CENTER: ADDRESS & PAYMENT FORMS */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SECTION 1: DELIVERY ADDRESS (Spec Page 4) */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2.5 text-slate-900 border-b pb-3">
              <MapPin size={22} className="text-blue-600" />
              <h2 className="text-xl font-bold">1. Shipping Address</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Harman Bawa"
                  {...register('fullName', { required: 'Name is required' })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
                {errors.fullName && <p className="text-xs text-red-500 font-medium">{errors.fullName.message}</p>}
              </div>

              {/* Mobile Number */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="10-digit number"
                  {...register('phone', { required: 'Phone number is required', minLength: { value: 10, message: 'Invalid phone' } })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
                {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone.message}</p>}
              </div>

              {/* Address Area */}
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Flat, House No., Building, Apartment, Street</label>
                <input 
                  type="text" 
                  placeholder="Complete home or office block address"
                  {...register('address', { required: 'Address detail is required' })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
                {errors.address && <p className="text-xs text-red-500 font-medium">{errors.address.message}</p>}
              </div>

              {/* Town/City */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Town / City</label>
                <input 
                  type="text" 
                  placeholder="Mohali / Ferozepur"
                  {...register('city', { required: 'City name is required' })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
                {errors.city && <p className="text-xs text-red-500 font-medium">{errors.city.message}</p>}
              </div>

              {/* Pin Code */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Pin Code</label>
                <input 
                  type="text" 
                  placeholder="6-digit postal code"
                  {...register('pincode', { required: 'Pincode is required' })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
                {errors.pincode && <p className="text-xs text-red-500 font-medium">{errors.pincode.message}</p>}
              </div>
            </div>
          </div>

          {/* SECTION 2: PAYMENT OPTIONS (Spec Page 4) */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-slate-900 border-b pb-3">
              <CreditCard size={22} className="text-pink-500" />
              <h2 className="text-xl font-bold">2. Select Payment Method</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* UPI Option */}
              <div 
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 border rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition ${paymentMethod === 'upi' ? 'border-blue-600 bg-blue-50/40 text-blue-600 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              >
                <span className="text-lg">📱</span>
                <span className="text-xs tracking-wide uppercase">UPI / GooglePay</span>
              </div>

              {/* Cards Option */}
              <div 
                onClick={() => setPaymentMethod('card')}
                className={`p-4 border rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50/40 text-blue-600 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              >
                <span className="text-lg">💳</span>
                <span className="text-xs tracking-wide uppercase">Credit / Debit Card</span>
              </div>

              {/* Cash on Delivery Option */}
              <div 
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 border rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50/40 text-blue-600 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              >
                <span className="text-lg">📦</span>
                <span className="text-xs tracking-wide uppercase">Cash On Delivery</span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT: ORDER SUMMARY PANEL (Spec Page 4) */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 sticky top-28">
          <div className="flex items-center gap-2 text-slate-800 border-b pb-3">
            <ShoppingBag size={18} />
            <h2 className="text-lg font-bold">Order Summary</h2>
          </div>

          {/* Quick item breakdown */}
          <div className="space-y-3 text-xs font-semibold text-slate-500 border-b pb-4">
            <div className="flex justify-between text-slate-800 text-sm">
              <span>Items Total ({orderSummary.itemsCount} products)</span>
              <span>₹{orderSummary.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charges</span>
              <span className="text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated GST Tax</span>
              <span>₹{orderSummary.gst}</span>
            </div>
          </div>

          {/* Grand total summary */}
          <div className="flex justify-between items-center text-slate-900">
            <span className="font-bold text-sm">Grand Total Amount</span>
            <span className="text-2xl font-black">₹{orderSummary.total}</span>
          </div>

          {/* Dynamic place order CTA button (Spec Page 7 loading guard support) */}
          <button 
            onClick={handleSubmit(onPlaceOrder)}
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Confirm & Place Order <CheckCircle size={16} />
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}