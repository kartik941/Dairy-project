import React, { useState, useEffect } from 'react';
import { CreditCard, ShieldCheck, ShoppingBag, ArrowRight, Smartphone, ArrowLeft, Clock } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';

export default function Checkout() {
  const navigate = useNavigate();
  
  const [pickupTime, setPickupTime] = useState(''); 
  const [paymentMethod, setPaymentMethod] = useState(''); 
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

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

  const grandTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    
    if (!pickupTime) {
      toast.error('⏰ Please select an Estimated Shop Arrival Time before booking!', { position: "top-right" });
      return;
    }

    if (!paymentMethod) {
      toast.error('❌ Please choose a Payment Methodology to verify your pre-order!', { position: "top-right" });
      return;
    }

    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv)) {
      toast.error('❌ Please fill all the card credentials!', { position: "top-right" });
      return;
    }
    if (paymentMethod === 'upi' && !upiId) {
      toast.error('❌ Please enter a valid UPI ID!', { position: "top-right" });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      
      // 🔥 AUTOMATIC TOKEN & DATE-TIME GENERATION ALGORITHM
      const generatedToken = "DD-" + Math.floor(1000 + Math.random() * 9000);
      const currentTimestamp = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });

      // Saving real active order receipt structure for Profile layout sync
      const structuredOrderPayload = {
        id: generatedToken,
        date: currentTimestamp,
        slot: pickupTime,
        status: "Pending Pickup", // Default dynamic initial state state
        total: grandTotal,
        items: cartItems.map(item => ({
          name: item.name,
          qty: item.quantity,
          price: item.price
        }))
      };

      // Committing details to storage pipeline before empty flush execution
      localStorage.setItem('latest_active_preorder', JSON.stringify(structuredOrderPayload));

      toast.success(`🎉 Pre-Order Request Booked for [${pickupTime}]! Shop par fresh ready milega. 🍦`, { position: "top-right" });
      
      // Clear Cart System Memory entirely
      localStorage.removeItem('dairy_cart'); 
      localStorage.setItem('dairy_cart', JSON.stringify([]));
      setCartItems([]); 
      
      window.dispatchEvent(new Event("storage"));
      
      setTimeout(() => {
        navigate('/profile'); 
      }, 100);

    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Pre-Order Booking</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Select your parameter options to avoid queue waiting time.</p>
        </div>
        <Link to="/products" className="flex items-center gap-2 text-xs font-black text-blue-600 dark:text-blue-400 hover:underline bg-blue-50 dark:bg-blue-950/50 px-4 py-2 rounded-xl border border-blue-100 dark:border-blue-900 transition active:scale-95">
          <ArrowLeft size={14} /> Back to Shop
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm transition-all hover:border-slate-200 dark:hover:border-slate-800">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock className="text-blue-600 animate-pulse" size={18} /> Estimated Shop Arrival Time
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {['15-30 Mins', '1 Hour Later', 'Evening Slot'].map((slot) => {
                const isTimeSelected = pickupTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPickupTime(slot)}
                    className={`p-3 rounded-xl border text-xs font-black transition-all transform active:scale-95 z-10 ${
                      isTimeSelected 
                        ? '!bg-blue-600 !border-blue-600 !text-white dark:!bg-blue-600 dark:!border-blue-500 dark:!text-white shadow-lg shadow-blue-500/20' 
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-6">
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2 border-b dark:border-slate-800 pb-3">
              <ShieldCheck className="text-blue-600" size={18} /> Choose Payment Methodology
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div onClick={() => setPaymentMethod('upi')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${paymentMethod === 'upi' ? 'border-blue-600 bg-blue-50/20 dark:bg-blue-950/20' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 hover:border-slate-300'}`}>
                <Smartphone className={paymentMethod === 'upi' ? 'text-blue-600' : 'text-slate-400'} size={22} />
                <div><p className="text-xs font-black text-slate-900 dark:text-white">Instant UPI</p><p className="text-[10px] text-slate-400">GPay, PhonePe</p></div>
              </div>
              <div onClick={() => setPaymentMethod('card')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50/20 dark:bg-blue-950/20' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 hover:border-slate-300'}`}>
                <CreditCard className={paymentMethod === 'card' ? 'text-blue-600' : 'text-slate-400'} size={22} />
                <div><p className="text-xs font-black text-slate-900 dark:text-white">Cards Portal</p><p className="text-[10px] text-slate-400">Credit / Debit</p></div>
              </div>
              <div onClick={() => setPaymentMethod('payAtShop')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${paymentMethod === 'payAtShop' ? 'border-blue-600 bg-blue-50/20 dark:bg-blue-950/20' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 hover:border-slate-300'}`}>
                <ShieldCheck className={paymentMethod === 'payAtShop' ? 'text-blue-600' : 'text-slate-400'} size={22} />
                <div><p className="text-xs font-black text-slate-900 dark:text-white">Pay at Counter</p><p className="text-[10px] text-slate-400">Pay inside shop</p></div>
              </div>
            </div>

            <div className="mt-6 p-5 bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/60 rounded-xl min-h-[120px] flex flex-col justify-center transition-all duration-300">
              {!paymentMethod && (
                <p className="text-xs font-black text-amber-500 text-center animate-pulse">⚠️ Configuration: Please choose a verification method from the options above.</p>
              )}
              {paymentMethod === 'upi' && (
                <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">⚡ UPI Authorization Gate</p>
                  <div className="flex gap-2">
                    <input type="text" placeholder="username@bankhandle" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="grow p-3 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl text-xs font-bold focus:outline-none text-slate-800 dark:text-white" />
                    <button type="button" onClick={() => { if(upiId) toast.success('🎉 UPI Handle Verified!'); }} className="bg-blue-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition active:scale-95">Verify</button>
                  </div>
                </div>
              )}
              {paymentMethod === 'card' && (
                <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">💳 Secured Gateway Authorization</p>
                  <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))} className="w-full p-3 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-white" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} className="p-3 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl text-xs font-bold text-center text-slate-800 dark:text-white" />
                    <input type="password" placeholder="CVV" value={cardCvv} onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))} className="p-3 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl text-xs font-bold text-center text-slate-800 dark:text-white" />
                  </div>
                </div>
              )}
              {paymentMethod === 'payAtShop' && (
                <div className="space-y-2 animate-in fade-in duration-200">
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">● Counter Execution Active</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">Bhai, aap aaiye, counter par direct cash ya scanner se swipe karke apna booking token code dekar package collect kar lijiye.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-6 sticky top-6">
          <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2 border-b dark:border-slate-800 pb-3">
            <ShoppingBag className="text-blue-600" size={18} /> Booking Summary
          </h3>
          <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
            {cartItems.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-xs">
                <p className="font-bold text-slate-800 dark:text-slate-200">{item.name} (×{item.quantity})</p>
                <p className="font-black text-slate-900 dark:text-white">₹{item.price * item.quantity}</p>
              </div>
            ))}
          </div>
          <div className="border-t dark:border-slate-800 pt-4 space-y-2.5 text-xs">
            <div className="flex justify-between text-sm font-black text-slate-900 dark:text-white border-t dark:border-slate-800 pt-3">
              <span>Total Pre-Order Bill</span>
              <span className="text-blue-600 dark:text-blue-400 text-base">₹{grandTotal}</span>
            </div>
          </div>
          <button onClick={handlePlaceOrder} disabled={isLoading || cartItems.length === 0} className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-blue-600 transition flex items-center justify-center gap-2 text-xs uppercase tracking-wider active:scale-95 shadow-md">
            {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <> Book Pre-Order Request</>}
          </button>
        </div>
      </div>
    </div>
  );
}