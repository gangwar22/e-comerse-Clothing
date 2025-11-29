import { Product, Order, User } from '../types';

export const mockProducts: Product[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `prod-${i + 1}`,
  name: [
    "Classic Cotton Tee", "Slim Fit Denim Jeans", "Leather Jacket", "Running Sneakers",
    "Floral Summer Dress", "Wool Blend Coat", "Casual Hoodie", "Silk Scarf", 
    "Chino Shorts", "Formal Blazer"
  ][i % 10] + ` ${Math.floor(i / 10) + 1}`,
  description: "Experience premium quality with this meticulously crafted item. Designed for comfort and style, it features durable materials and a modern fit suitable for any occasion.",
  price: Math.floor(Math.random() * 200) + 20,
  originalPrice: i % 3 === 0 ? Math.floor(Math.random() * 300) + 50 : undefined,
  category: i % 4 === 0 ? 'Men' : i % 4 === 1 ? 'Women' : i % 4 === 2 ? 'Kids' : 'Accessories',
  image: `https://picsum.photos/seed/prod${i}/600/800`,
  images: [
    `https://picsum.photos/seed/prod${i}/600/800`,
    `https://picsum.photos/seed/prod${i}-detail1/600/800`,
    `https://picsum.photos/seed/prod${i}-detail2/600/800`,
  ],
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Black', 'Blue', 'White'],
  rating: 3 + Math.random() * 2,
  reviews: Math.floor(Math.random() * 500),
  isNew: i < 5,
  inStock: i !== 15 // Simulate one out of stock
}));

export const mockUser: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1 234 567 8900',
  gender: 'Male',
  role: 'user', // Change to 'admin' to see admin panel link
  profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  addresses: [
    { 
      id: 'addr-1', 
      fullName: 'John Doe',
      phone: '1234567890',
      street: '123 Main St', 
      city: 'New York', 
      state: 'NY', 
      zip: '10001', 
      type: 'Home',
      isDefault: true 
    }
  ]
};

// Helper to get random product for mock order items
const getRandomProduct = () => mockProducts[Math.floor(Math.random() * mockProducts.length)];

export const mockOrders: Order[] = [
  {
    id: 'ord-1234',
    date: '2023-10-15',
    status: 'Delivered',
    total: 125.00,
    items: [
      { ...mockProducts[0], quantity: 1, selectedSize: 'M', selectedColor: 'Black' },
      { ...mockProducts[3], quantity: 1, selectedSize: '9', selectedColor: 'White' }
    ]
  },
  {
    id: 'ord-5678',
    date: '2023-11-02',
    status: 'Processing',
    total: 89.50,
    items: [
      { ...mockProducts[6], quantity: 2, selectedSize: 'L', selectedColor: 'Grey' }
    ]
  }
];