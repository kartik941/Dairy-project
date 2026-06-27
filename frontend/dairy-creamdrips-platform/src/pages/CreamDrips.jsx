import React, { useState, useEffect } from 'react';
import { X, ZoomIn, Heart, Star } from 'lucide-react';
import { toast } from 'react-toastify';

// Premium high quality images data structure
const GALLERY_IMAGES = [
  { id: 101, name: 'Wildberry Sundae Drip', desc: 'Loaded with fresh organic blueberries and rich premium cream.', tag: 'Fruit Special', price: 149, rating: 5.0, image: 'https://images.unsplash.com/photo-1501443769991-63b0327be99d?w=800', category: 'CreamDrips' },
  { id: 102, name: 'Dark Chocolate Fudge', desc: 'Double layer of melted dark fudge with roasted cocoa nuts.', tag: 'Best Seller', price: 179, rating: 4.9, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800', category: 'CreamDrips' },
  { id: 103, name: 'Classic Caramel Waffle', desc: 'Crispy waffle basket dripping with hot salted butter caramel.', tag: 'Trending', price: 199, rating: 4.7, image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800', category: 'CreamDrips' },
  { id: 104, name: 'Matcha Green Velvet', desc: 'Authentic organic green tea slow churned into smooth rich gelato.', tag: 'New Arrival', price: 159, rating: 4.6, image: 'https://images.unsplash.com/photo-1505935428862-770b6f24f629?w=800', category: 'CreamDrips' },
  { id: 105, name: 'Mango Alphonso Swirl', desc: 'Real Alphonso mango pulp whipped into pure velvety base.', tag: 'Seasonal', price: 139, rating: 4.8, image: 'https://images.unsplash.com/photo-1534706936960-85aa263fbd64?w=800', category: 'CreamDrips' },
  { id: 106, name: 'Mint Chocolate Crackle', desc: 'Refreshing cool mint base loaded with micro chocolate crunch shards.', tag: 'Premium', price: 169, rating: 4.7, image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=800', category: 'CreamDrips' }
];

export default function CreamDrips() {
  const [activeImg, setActiveImg] = useState(null);
  const [likedItems, setLikedItems] = useState({});
  const [localCart, setLocalCart] = useState([]);

  useEffect(() => {
    setLocalCart(JSON.parse(localStorage.getItem('dairy_cart')) || []);
  }, []);

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // 🔥 DYNAMIC HANDLER: Modal ke andar se Cart me real item push karne ke liye
  const handleAddToCartFromModal = (iceCream) => {
    const currentCart = JSON.parse(localStorage.getItem('dairy_cart')) || [];
    const existingItemIndex = currentCart.findIndex(item => item.id === iceCream.id);

    if (existingItemIndex > -1) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({
        id: iceCream.id,
        name: iceCream.name,
        price: iceCream.price,
        image: iceCream.image,
        unit: 'Scoop',
        quantity: 1,
        category: 'CreamDrips'
      });
    }

    localStorage.setItem('dairy_cart', JSON.stringify(currentCart));
    setLocalCart(currentCart);
    
    // Global Navbar count syncing channel trigger
    window.dispatchEvent(new Event('cart_updated'));
    toast.success(`${iceCream.name} added to cart! 🍦`);
    setActiveImg(null); // Modal close kar do successful add ke baad
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
          The <span className="text-pink-500">CreamDrips</span> Canvas 🍦
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Explore our visual showcase of premium, slow-churned artisan ice creams. Click any drip to experience pure luxury details.
        </p>
      </div>

      {/* GRID VIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_IMAGES.map((item) => (
          <div 
            key={item.id}
            onClick={() => setActiveImg(item)}
            className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative"
          >
            <div className="h-72 overflow-hidden relative bg-slate-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <div className="bg-white/90 p-3 rounded-full text-slate-900 shadow-md">
                  <ZoomIn size={22} />
                </div>
              </div>
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-pink-600 text-xs font-bold px-3 py-1.5 rounded-xl">
                {item.tag}
              </span>
              <button 
                onClick={(e) => toggleLike(item.id, e)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-slate-600 hover:text-pink-500 transition"
              >
                <Heart size={18} fill={likedItems[item.id] ? '#ec4899' : 'none'} className={likedItems[item.id] ? 'text-pink-500' : ''} />
              </button>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl text-slate-800 group-hover:text-pink-500 transition-colors">{item.name}</h3>
              <p className="text-slate-500 text-sm mt-2 line-clamp-2">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX MODAL VIEW */}
      {activeImg && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setActiveImg(null)}>
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveImg(null)} className="absolute top-4 right-4 bg-slate-900 text-white p-2 rounded-full hover:bg-pink-500 transition z-10">
              <X size={20} />
            </button>
            <div className="w-full md:w-3/5 h-64 md:h-[450px] bg-slate-100">
              <img src={activeImg.image} alt={activeImg.name} className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-2/5 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="bg-pink-100 text-pink-600 text-xs font-black px-2.5 py-1 rounded-lg uppercase">{activeImg.tag}</span>
                <h2 className="text-2xl font-black text-slate-900">{activeImg.name}</h2>
                <p className="text-slate-600 leading-relaxed text-sm">{activeImg.desc}</p>
                <div className="text-2xl font-black text-pink-600">₹{activeImg.price}</div>
                <div className="flex items-center gap-1.5 text-amber-500">
                  <Star size={18} fill="currentColor" />
                  <span className="text-slate-400 text-xs font-medium ml-1">({activeImg.rating} Rating)</span>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                {/* 🔥 UPDATED: Ab yeh seedha Cart me save karega */}
                <button 
                  onClick={() => handleAddToCartFromModal(activeImg)}
                  className="w-full bg-pink-500 text-white font-bold py-4 rounded-xl hover:bg-pink-600 shadow-lg shadow-pink-100 transition duration-200 text-sm"
                >
                  Add to Cart 🍦
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}