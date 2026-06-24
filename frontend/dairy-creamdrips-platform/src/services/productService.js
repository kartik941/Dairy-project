// Jab dost ki API ready ho jayegi, bas is function ke andar axios.get('/api/products') daal dena.
export const fetchMockProducts = async () => {
  return [
    { id: 1, name: 'Fresh Cow Milk', price: 60, image: 'milk.jpg', category: 'Dairy' },
    { id: 2, name: 'Chocolate Fudge Drip', price: 120, image: 'icecream.jpg', category: 'CreamDrips' },
  ];
};