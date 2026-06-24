import React, { useState } from 'react';
import { X, ZoomIn, Heart, Star } from 'lucide-react';

// Premium high quality images data structure
const GALLERY_IMAGES = [
  { id: 1, title: 'Wildberry Sundae Drip', desc: 'Loaded with fresh organic blueberries and rich premium cream.', tag: 'Fruit Special', img: 'https://images.unsplash.com/photo-1501443769991-63b0327be99d?w=800' },
  { id: 2, title: 'Dark Chocolate Fudge', desc: 'Double layer of melted dark fudge with roasted cocoa nuts.', tag: 'Best Seller', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800' },
  { id: 3, title: 'Classic Caramel Waffle', desc: 'Crispy waffle basket dripping with hot salted butter caramel.', tag: 'Trending', img: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800' },
  { id: 4, title: 'Matcha Green Velvet', desc: 'Authentic organic green tea slow churned into smooth rich gelato.', tag: 'New Arrival', img: 'https://images.unsplash.com/photo-1505935428862-770b6f24f629?w=800' },
  { id: 5, title: 'Mango Alphonso Swirl', desc: 'Real Alphonso mango pulp whipped into pure velvety base.', tag: 'Seasonal', img: 'https://images.unsplash.com/photo-1534706936960-85aa263fbd64?w=800' },
  { id: 6, title: 'Mint Chocolate Crackle', desc: 'Refreshing cool mint base loaded with micro chocolate crunch shards.', tag: 'Premium', img: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=800' }
];

export default function CreamDrips() {
  // State for active image modal placeholder
  const [activeImg, setActiveImg] = useState(null);
  const [likedItems, setLikedItems] = useState({});

  const toggleLike = (id, e) => {
    e.stopPropagation(); // Card click handler trigger na ho
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
          The <span className="text-pink-500">CreamDrips</span> Canvas 🍦
        </h1>
        <p className="text-slate-500 text-lg">
          Explore our visual showcase of premium, slow-churned artisan ice creams. Click any drip to experience pure luxury details.
        </p>
      </div>

      {/* GRID VIEW (Page 4 Section 7 Spec) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_IMAGES.map((item) => (
          <div 
            key={item.id}
            onClick={() => setActiveImg(item)}
            className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative"
          >
            {/* Image Wrap */}
            <div className="h-72 overflow-hidden relative bg-slate-100">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <div className="bg-white/90 p-3 rounded-full text-slate-900 shadow-md">
                  <ZoomIn size={22} />
                </div>
              </div>

              {/* Badges */}
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-pink-600 text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm">
                {item.tag}
              </span>

              {/* Wishlist Button */}
              <button 
                onClick={(e) => toggleLike(item.id, e)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-slate-600 hover:text-pink-500 shadow-sm transition"
              >
                <Heart size={18} fill={likedItems[item.id] ? '#ec4899' : 'none'} className={likedItems[item.id] ? 'text-pink-500' : ''} />
              </button>
            </div>

            {/* Title Metadata */}
            <div className="p-6">
              <h3 className="font-bold text-xl text-slate-800 group-hover:text-pink-500 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm mt-2 line-clamp-2">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX MODAL VIEW (Popup Screen) */}
      {activeImg && (
        <div 
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveImg(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()} // Close prevent counter click inside modal
          >
            {/* Close Cross button */}
            <button 
              onClick={() => setActiveImg(null)}
              className="absolute top-4 right-4 bg-slate-900 text-white p-2 rounded-full hover:bg-pink-500 transition z-10"
            >
              <X size={20} />
            </button>

            {/* Left Big Image */}
            <div className="w-full md:w-3/5 h-64 md:h-112.5 bg-slate-100">
              <img src={activeImg.img} alt={activeImg.title} className="w-full h-full object-cover" />
            </div>

            {/* Right Side Descriptions */}
            <div className="w-full md:w-2/5 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="bg-pink-100 text-pink-600 text-xs font-black px-2.5 py-1 rounded-lg uppercase">
                  {activeImg.tag}
                </span>
                <h2 className="text-2xl font-black text-slate-900">{activeImg.title}</h2>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {activeImg.desc}
                </p>
                <div className="flex items-center gap-1.5 text-amber-500">
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <span className="text-slate-400 text-xs font-medium ml-1">(5.0 Artisan Choice)</span>
                </div>
              </div>

              {/* Static Functional Order trigger placeholder */}
              <div className="pt-4 border-t border-slate-100">
                <button 
                  onClick={() => { alert(`${activeImg.title} added to pre-order stack!`); setActiveImg(null); }}
                  className="w-full bg-pink-500 text-white font-semibold py-3.5 rounded-xl hover:bg-pink-600 shadow-lg shadow-pink-100 transition"
                >
                  Order This Drip 🍦
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}