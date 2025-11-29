import { Product, Order, User } from '../types';

// Curated list of fashion images by category
const PRODUCT_IMAGES = {
  Men: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80", // White Tee
    "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=600&q=80", // Men Suit/Jacket
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80", // Mens Fashion
    "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=600&q=80", // Mens Sportswear
    "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=600&q=80", // Jeans
  ],
  Women: [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", // Fashion Model
    "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80", // Black Dress
    "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?auto=format&fit=crop&w=600&q=80", // Blouse
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80", // Shirt
    "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80", // Dress
  ],
  Kids: [
    "https://images.unsplash.com/photo-1519238263496-6362d74c1123?auto=format&fit=crop&w=600&q=80", // Kids Fashion
    "https://images.unsplash.com/photo-1503919545885-7f4941196304?auto=format&fit=crop&w=600&q=80", // Girl Dress
    "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80", // Boy Fashion
    "https://images.unsplash.com/photo-1622290291314-883a9c80e30f?auto=format&fit=crop&w=600&q=80", // Kids Play
    "https://images.unsplash.com/photo-1621452773781-0f992fd0f5d0?auto=format&fit=crop&w=600&q=80", // Baby
  ],
  Accessories: [
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80", // Bag
    "https://images.unsplash.com/photo-1509941943102-10c232535736?auto=format&fit=crop&w=600&q=80", // Watch
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80", // Sunglasses
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80", // Shoes
    "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=600&q=80", // Jewelry
  ]
};

export const mockProducts: Product[] = Array.from({ length: 20 }).map((_, i) => {
  const categoryCycle = ['Men', 'Women', 'Kids', 'Accessories'];
  const category = categoryCycle[i % 4] as keyof typeof PRODUCT_IMAGES;
  const imageIndex = Math.floor(i / 4) % 5;
  const mainImage = PRODUCT_IMAGES[category][imageIndex];

  return {
    id: `prod-${i + 1}`,
    name: [
      "Classic Cotton Tee", "Elegant Evening Dress", "Kids Playful Set", "Leather Crossbody Bag",
      "Slim Fit Denim Jeans", "Floral Summer Blouse", "Junior Denim Jacket", "Classic Chronograph Watch",
      "Tailored Wool Coat", "Silk Midi Skirt", "Comfort Cotton Onesie", "Aviator Sunglasses", 
      "Casual Hoodie", "High-Waist Trousers", "Graphic Print Tee", "Running Sneakers",
      "Formal Blazer", "Knitted Sweater", "Party Dress", "Silver Pendant Necklace"
    ][i % 20],
    description: "Experience premium quality with this meticulously crafted item. Designed for comfort and style, it features durable materials and a modern fit suitable for any occasion.",
    price: Math.floor(Math.random() * 200) + 20,
    originalPrice: i % 3 === 0 ? Math.floor(Math.random() * 300) + 50 : undefined,
    category: category,
    image: mainImage,
    images: [
      mainImage,
      mainImage.replace('w=600', 'w=601'), // Trick unplash to give slightly diff crop or just same for mock
      mainImage.replace('w=600', 'w=602'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Blue', 'White'],
    rating: 3 + Math.random() * 2,
    reviews: Math.floor(Math.random() * 500),
    isNew: i < 5,
    inStock: i !== 15 // Simulate one out of stock
  };
});

export const mockUser: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1 234 567 8900',
  gender: 'Male',
  role: 'user', // Change to 'admin' to see admin panel link
  profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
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