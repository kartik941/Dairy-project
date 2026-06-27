export const MOCK_PRODUCTS = [
  // Dairy Category Items
  { id: 1, name: 'Premium Cow Ghee', price: 650, unit: '1L', rating: 4.8, image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500', category: 'Dairy' },
  { id: 2, name: 'Fresh Paneer', price: 120, unit: '200g', rating: 4.5, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500', category: 'Dairy' },
  { id: 3, name: 'Organic Full Cream Milk', price: 66, unit: '1L', rating: 4.9, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500', category: 'Dairy' },
  
  // 🔥 ADDED: CreamDrips Category Items inside general catalog so filters can read it!
  { id: 101, name: 'Wildberry Sundae Drip', price: 149, unit: 'Scoop', rating: 5.0, image: 'https://images.unsplash.com/photo-1501443769991-63b0327be99d?w=500', category: 'CreamDrips' },
  { id: 102, name: 'Dark Chocolate Fudge', price: 179, unit: 'Scoop', rating: 4.9, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500', category: 'CreamDrips' },
  { id: 103, name: 'Classic Caramel Waffle', price: 199, unit: 'Scoop', rating: 4.7, image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500', category: 'CreamDrips' },
  { 
  id: 4, // unique id rakhna
  name: 'Bawa Special Malai Paneer', 
  price: 150, 
  unit: '250g', 
  rating: 4.9, 
  image: 'YAHAN_APNI_NAYI_IMAGE_KA_LINK_DALO', 
  category: 'Dairy' 
}
];

export const MOCK_ICE_CREAMS = [
  { id: 101, name: 'Wildberry Sundae Drip', price: 149, rating: 5.0, tag: 'Fruit Special', image: 'https://images.unsplash.com/photo-1501443769991-63b0327be99d?w=500' },
  { id: 102, name: 'Dark Chocolate Fudge', price: 179, rating: 4.9, tag: 'Best Seller', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
  { id: 103, name: 'Classic Caramel Waffle', price: 199, rating: 4.7, tag: 'Trending', image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500' }
];