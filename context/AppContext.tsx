import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order, FilterState, Address, ToastMessage } from '../types';
import { mockProducts, mockUser, mockOrders } from '../services/mockData';

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // Product IDs
  user: User | null;
  orders: Order[];
  toasts: ToastMessage[];
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (details: any) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  login: (email: string) => Promise<void>;
  logout: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  // Profile & Address Methods
  updateUserProfile: (data: Partial<User>) => Promise<void>;
  addUserAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  updateUserAddress: (id: string, address: Partial<Address>) => Promise<void>;
  deleteUserAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  showToast: (type: 'success' | 'error' | 'info', message: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null); // Start logged out
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setProducts(mockProducts);
      
      // Load orders from LocalStorage
      const storedOrders = localStorage.getItem('luxe_orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        setOrders(mockOrders);
      }
      
      // Auto-login for demo purposes if needed
      // setUser(mockUser); 
    }, 500);
  }, []);

  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size && item.selectedColor === color)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, selectedSize: size, selectedColor: color }];
    });
    showToast('success', 'Added to cart');
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast('info', 'Item removed');
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      if (prev.includes(id)) {
        showToast('info', 'Removed from wishlist');
        return prev.filter(i => i !== id);
      } else {
        showToast('success', 'Added to wishlist');
        return [...prev, id];
      }
    });
  };

  const clearCart = () => setCart([]);

  const placeOrder = async (details: any) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          status: 'Processing',
          total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
          items: [...cart]
        };
        
        setOrders(prev => {
          const updatedOrders = [newOrder, ...prev];
          localStorage.setItem('luxe_orders', JSON.stringify(updatedOrders));
          return updatedOrders;
        });
        
        clearCart();
        showToast('success', 'Order placed successfully!');
        resolve();
      }, 1000);
    });
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => {
      const updatedOrders = prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      );
      localStorage.setItem('luxe_orders', JSON.stringify(updatedOrders));
      return updatedOrders;
    });
    showToast('info', `Order ${status}`);
  };

  const login = async (email: string) => {
    // Mock login
    setUser({ ...mockUser, email });
    showToast('success', `Welcome back, ${mockUser.name}`);
  };

  const logout = () => {
    setUser(null);
    showToast('info', 'Logged out successfully');
  };

  // --- Profile & Address Management (Simulating Backend APIs) ---

  const updateUserProfile = async (data: Partial<User>) => {
    if (!user) return;
    return new Promise<void>(resolve => {
      setTimeout(() => {
        setUser(prev => prev ? { ...prev, ...data } : null);
        showToast('success', 'Profile updated successfully');
        resolve();
      }, 800);
    });
  };

  const addUserAddress = async (addressData: Omit<Address, 'id'>) => {
    if (!user) return;
    return new Promise<void>(resolve => {
      setTimeout(() => {
        const newAddress: Address = {
          ...addressData,
          id: `addr-${Date.now()}`,
          // If it's the first address, make it default automatically
          isDefault: user.addresses.length === 0 || addressData.isDefault
        };
        
        setUser(prev => {
          if (!prev) return null;
          let updatedAddresses = [...prev.addresses];
          if (newAddress.isDefault) {
             updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
          }
          return { ...prev, addresses: [...updatedAddresses, newAddress] };
        });
        showToast('success', 'Address added');
        resolve();
      }, 600);
    });
  };

  const updateUserAddress = async (id: string, addressData: Partial<Address>) => {
     if (!user) return;
     return new Promise<void>(resolve => {
       setTimeout(() => {
         setUser(prev => {
           if (!prev) return null;
           let updatedAddresses = prev.addresses.map(a => a.id === id ? { ...a, ...addressData } : a);
           
           if (addressData.isDefault) {
             updatedAddresses = updatedAddresses.map(a => a.id === id ? a : { ...a, isDefault: false });
           }
           
           return { ...prev, addresses: updatedAddresses };
         });
         showToast('success', 'Address updated');
         resolve();
       }, 600);
     });
  };

  const deleteUserAddress = async (id: string) => {
    if (!user) return;
    return new Promise<void>(resolve => {
      setTimeout(() => {
        setUser(prev => prev ? { ...prev, addresses: prev.addresses.filter(a => a.id !== id) } : null);
        showToast('info', 'Address deleted');
        resolve();
      }, 500);
    });
  };

  const setDefaultAddress = async (id: string) => {
    if (!user) return;
    return new Promise<void>(resolve => {
      setTimeout(() => {
        setUser(prev => {
          if (!prev) return null;
          return {
            ...prev,
            addresses: prev.addresses.map(a => ({ ...a, isDefault: a.id === id }))
          };
        });
        showToast('success', 'Default address updated');
        resolve();
      }, 400);
    });
  };

  return (
    <AppContext.Provider value={{
      products, cart, wishlist, user, orders, toasts,
      addToCart, removeFromCart, updateQuantity, toggleWishlist, clearCart,
      placeOrder, updateOrderStatus, login, logout, searchQuery, setSearchQuery,
      updateUserProfile, addUserAddress, updateUserAddress, deleteUserAddress, setDefaultAddress,
      showToast, removeToast
    }}>
      {children}
      {/* Global Toast Container */}
      <div className="fixed top-20 right-4 z-50 flex flex-col space-y-2 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className={`pointer-events-auto flex items-center p-4 mb-4 text-sm text-white rounded-lg shadow-lg transform transition-all duration-300 translate-x-0 ${
             t.type === 'success' ? 'bg-green-500' : t.type === 'error' ? 'bg-red-500' : 'bg-gray-800'
          }`}>
             {t.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};