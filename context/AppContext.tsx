import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, CartItem, User, Order, FilterState, Address, ToastMessage } from '../types';
import { mockProducts, mockUser as defaultMockUser, mockOrders as defaultMockOrders } from '../services/mockData';

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  user: User | null;
  orders: Order[];
  toasts: ToastMessage[];
  theme: 'light' | 'dark';
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  requireAuth: (action: () => void) => void;
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (details: any) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  login: (email: string, name?: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
  addUserAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  updateUserAddress: (id: string, address: Partial<Address>) => Promise<void>;
  deleteUserAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  showToast: (type: 'success' | 'error' | 'info', message: string) => void;
  removeToast: (id: string) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// --- DATA SIMULATION UTILS ---
// In a real app, these are database tables.
const DB = {
  getUsers: () => JSON.parse(localStorage.getItem('db_users') || '[]'),
  saveUsers: (users: any[]) => localStorage.setItem('db_users', JSON.stringify(users)),
  getUserData: (userId: string) => {
    const carts = JSON.parse(localStorage.getItem('db_carts') || '{}');
    const wishlists = JSON.parse(localStorage.getItem('db_wishlists') || '{}');
    const orders = JSON.parse(localStorage.getItem('db_orders') || '{}');
    return {
      cart: carts[userId] || [],
      wishlist: wishlists[userId] || [],
      orders: orders[userId] || []
    };
  },
  saveUserData: (userId: string, type: 'cart'|'wishlist'|'orders', data: any) => {
    const storeKey = `db_${type}s`; // db_carts, db_wishlists
    const store = JSON.parse(localStorage.getItem(storeKey) || '{}');
    store[userId] = data;
    localStorage.setItem(storeKey, JSON.stringify(store));
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const navigate = useNavigate(); // Now available because AppProvider is inside HashRouter
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  
  // User-specific Data States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    // Theme Init
    const savedTheme = localStorage.getItem('luxe_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }

    // Load Products
    setTimeout(() => {
      setProducts(mockProducts);
    }, 500);

    // Check for existing session
    const storedUser = localStorage.getItem('luxe_session_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      loadUserData(parsedUser.id);
    }
  }, []);

  // --- Auth Logic ---

  const loadUserData = (userId: string) => {
    const data = DB.getUserData(userId);
    setCart(data.cart);
    setWishlist(data.wishlist);
    // If no orders in DB, use mock orders for display if it's the demo user
    setOrders(data.orders.length > 0 ? data.orders : (userId === 'user-1' ? defaultMockOrders : []));
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = DB.getUsers();
        const existing = users.find((u: any) => u.email === email);
        
        if (existing) {
          showToast('error', 'This email is already registered. Please login instead.');
          resolve(false);
          return;
        }

        const newUser: User = {
          id: `u-${Date.now()}`,
          name,
          email,
          role: 'user',
          addresses: [],
          profileImage: '' 
        };

        // Save to "DB"
        users.push({ ...newUser, password }); // Store with password
        DB.saveUsers(users);
        
        // Auto login
        setUser(newUser);
        localStorage.setItem('luxe_session_user', JSON.stringify(newUser));
        loadUserData(newUser.id); // Load empty data for new user
        
        showToast('success', 'Account created successfully!');
        closeLoginModal();
        resolve(true);
      }, 1000);
    });
  };

  const login = async (email: string, name?: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Special case for the "Demo User" in mockData
        if (email === defaultMockUser.email) {
            setUser(defaultMockUser);
            localStorage.setItem('luxe_session_user', JSON.stringify(defaultMockUser));
            loadUserData(defaultMockUser.id);
            showToast('success', `Welcome back, ${defaultMockUser.name}`);
            closeLoginModal();
            resolve(true);
            return;
        }

        const users = DB.getUsers();
        const foundUser = users.find((u: any) => u.email === email);

        if (foundUser) {
          // Remove password before setting state
          const { password, ...safeUser } = foundUser;
          setUser(safeUser);
          localStorage.setItem('luxe_session_user', JSON.stringify(safeUser));
          loadUserData(safeUser.id);
          showToast('success', `Welcome back, ${safeUser.name}`);
          closeLoginModal();
          resolve(true);
        } else {
          // For demo purposes, allow login if it doesn't exist but warn
          showToast('error', 'User not found. Please Sign Up.');
          resolve(false);
        }
      }, 800);
    });
  };

  const logout = () => {
    // 1. Clear Local Storage / Tokens
    localStorage.removeItem('luxe_session_user');
    
    // 2. Clear Context State
    setUser(null);
    setCart([]);
    setWishlist([]);
    setOrders([]);

    // 3. Instant Redirect to Home
    // We use replace: true to avoid back button issues
    navigate('/', { replace: true });
    
    // 4. Feedback
    showToast('info', 'Logged out successfully');
  };

  // --- Protected Actions Middleware ---
  const requireAuth = (action: () => void) => {
    if (user) {
      action();
    } else {
      setIsLoginModalOpen(true);
      showToast('info', 'Please login to continue');
    }
  };

  // --- Data Modifiers (Wrapped with Persistence) ---

  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    if (!user) return; // Should be caught by requireAuth UI, but safety check
    
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      let newCart;
      if (existing) {
        newCart = prev.map(item => 
          (item.id === product.id && item.selectedSize === size && item.selectedColor === color)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newCart = [...prev, { ...product, quantity, selectedSize: size, selectedColor: color }];
      }
      DB.saveUserData(user.id, 'cart', newCart);
      return newCart;
    });
    showToast('success', 'Added to cart');
  };

  const removeFromCart = (id: string) => {
    if (!user) return;
    setCart(prev => {
      const newCart = prev.filter(item => item.id !== id);
      DB.saveUserData(user.id, 'cart', newCart);
      return newCart;
    });
    showToast('info', 'Item removed');
  };

  const updateQuantity = (id: string, qty: number) => {
    if (!user || qty < 1) return;
    setCart(prev => {
      const newCart = prev.map(item => item.id === id ? { ...item, quantity: qty } : item);
      DB.saveUserData(user.id, 'cart', newCart);
      return newCart;
    });
  };

  const toggleWishlist = (id: string) => {
    if (!user) return;
    setWishlist(prev => {
      let newWishlist;
      if (prev.includes(id)) {
        showToast('info', 'Removed from wishlist');
        newWishlist = prev.filter(i => i !== id);
      } else {
        showToast('success', 'Added to wishlist');
        newWishlist = [...prev, id];
      }
      DB.saveUserData(user.id, 'wishlist', newWishlist);
      return newWishlist;
    });
  };

  const clearCart = () => {
    if (!user) return;
    setCart([]);
    DB.saveUserData(user.id, 'cart', []);
  };

  const placeOrder = async (details: any) => {
    if (!user) return;
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        // Notification simulation
        showToast('success', `Email sent to ${user.email} with order details.`);
        setTimeout(() => {
           showToast('success', `WhatsApp notification sent to ${user.phone || 'registered number'}.`);
        }, 1500);

        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          status: 'Processing',
          total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
          items: [...cart]
        };
        
        console.log('Project Details (Order Payload):', { user, order: newOrder, address: details.address });

        setOrders(prev => {
          const newOrders = [newOrder, ...prev];
          DB.saveUserData(user.id, 'orders', newOrders);
          return newOrders;
        });
        
        clearCart();
        resolve();
      }, 1000);
    });
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    if (!user) return;
    setOrders(prev => {
      const newOrders = prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      );
      DB.saveUserData(user.id, 'orders', newOrders);
      return newOrders;
    });
    showToast('info', `Order ${status}`);
  };

  // --- Profile methods ---
  const updateUserProfile = async (data: Partial<User>) => {
      if (!user) return;
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('luxe_session_user', JSON.stringify(updatedUser));
      // Update in "DB"
      const users = DB.getUsers();
      const idx = users.findIndex((u:any) => u.id === user.id);
      if(idx !== -1) {
          users[idx] = { ...users[idx], ...data };
          DB.saveUsers(users);
      }
      showToast('success', 'Profile updated');
  };

  const addUserAddress = async (addressData: Omit<Address, 'id'>) => {
     if(!user) return;
     const newAddress = { ...addressData, id: `addr-${Date.now()}`, isDefault: user.addresses.length === 0 };
     const newAddresses = [...user.addresses, newAddress];
     updateUserProfile({ addresses: newAddresses });
  };

  const updateUserAddress = async (id: string, addressData: Partial<Address>) => {
      if(!user) return;
      const newAddresses = user.addresses.map(a => a.id === id ? { ...a, ...addressData } : a);
      updateUserProfile({ addresses: newAddresses });
  };

  const deleteUserAddress = async (id: string) => {
      if(!user) return;
      const newAddresses = user.addresses.filter(a => a.id !== id);
      updateUserProfile({ addresses: newAddresses });
  };

  const setDefaultAddress = async (id: string) => {
      if(!user) return;
      const newAddresses = user.addresses.map(a => ({ ...a, isDefault: a.id === id }));
      updateUserProfile({ addresses: newAddresses });
  };

  // Toast Helpers
  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => removeToast(id), 3000);
  };
  const removeToast = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));
  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('luxe_theme', newTheme);
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
      return newTheme;
    });
  };
  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  return (
    <AppContext.Provider value={{
      products, cart, wishlist, user, orders, toasts, theme,
      addToCart, removeFromCart, updateQuantity, toggleWishlist, clearCart,
      placeOrder, updateOrderStatus, login, signup, logout, searchQuery, setSearchQuery,
      updateUserProfile, addUserAddress, updateUserAddress, deleteUserAddress, setDefaultAddress,
      showToast, removeToast, toggleTheme,
      isLoginModalOpen, openLoginModal, closeLoginModal, requireAuth
    }}>
      {children}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:top-24 md:right-4 z-[100] flex flex-col space-y-2 pointer-events-none w-full max-w-sm px-4 md:px-0">
        {toasts.map(t => (
          <div key={t.id} className={`pointer-events-auto flex items-center p-4 text-sm font-medium text-white rounded-lg shadow-xl animate-in slide-in-from-top-2 md:slide-in-from-right-5 ${
             t.type === 'success' ? 'bg-green-600' : t.type === 'error' ? 'bg-red-600' : 'bg-gray-800 dark:bg-gray-700'
          }`}>
             {t.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};