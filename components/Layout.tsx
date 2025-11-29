import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, User as UserIcon, Menu, X, Search, Sun, Moon, LogOut } from 'lucide-react';
import { AiStylist } from './AiStylist';
import { LoginModal } from './Auth/LoginModal';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC = () => {
  const { cart, wishlist, user, logout, searchQuery, setSearchQuery, products, theme, toggleTheme, openLoginModal } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState<typeof products>([]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 1) {
      setSuggestions(products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (id: string) => {
    navigate(`/product/${id}`);
    setSuggestions([]);
    setSearchQuery('');
    setIsMenuOpen(false);
  };

  const handleProtectedAction = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (user) {
      navigate(path);
    } else {
      openLoginModal();
    }
  };

  const handleLogout = () => {
    setIsMenuOpen(false);
    logout();
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <LoginModal />
      
      {/* Top Bar (Desktop Only) */}
      <div className="hidden lg:block bg-gray-900 dark:bg-black text-white py-2 text-xs font-medium tracking-wide">
        <div className="container mx-auto px-8 flex justify-between items-center">
          <p>Free Shipping on orders over $100 | Easy 30-Day Returns</p>
          <div className="flex space-x-6">
            <Link to="/help" className="hover:text-gray-300">Help Center</Link>
            <Link to="/track" className="hover:text-gray-300">Track Order</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800 transition-all duration-300 h-20 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px]">
          <div className="flex justify-between items-center w-full gap-4">
            
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center gap-4 lg:gap-12">
              <div className="flex items-center">
                <button 
                  className="lg:hidden mr-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
                <Link to="/" className="text-xl md:text-2xl lg:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tighter uppercase font-serif whitespace-nowrap">
                  Desi Flexxs
                </Link>
              </div>

              {/* Desktop Mega Menu Links */}
              <div className="hidden lg:flex items-center space-x-8">
                {['Men', 'Women', 'Kids', 'Accessories'].map((cat) => (
                  <Link 
                    key={cat}
                    to={`/shop?category=${cat}`} 
                    className="group relative h-20 flex items-center text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {cat}
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop/Tablet Search Bar */}
            <div className="hidden md:block flex-1 max-w-xl lg:max-w-2xl px-4 lg:px-12 relative group">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-12 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 border-none rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white dark:focus:bg-gray-700 transition-all duration-300 shadow-inner"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={handleSearch}
                />
              </div>
              
              <AnimatePresence>
                {suggestions.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-4 lg:left-12 right-4 lg:right-12 mt-2 bg-white dark:bg-gray-800 shadow-2xl rounded-xl py-2 z-50 border border-gray-100 dark:border-gray-700 overflow-hidden"
                  >
                    {suggestions.map(p => (
                      <div 
                        key={p.id} 
                        className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer flex items-center gap-4 transition-colors group/item"
                        onClick={() => handleSuggestionClick(p.id)}
                      >
                         <img src={p.image} alt="" className="w-10 h-10 rounded-md object-cover shadow-sm" loading="lazy" />
                         <div className="flex-1">
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{p.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{p.category}</p>
                         </div>
                         <span className="text-sm font-bold text-indigo-600">${p.price}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Icons Section - Visible on Tablet (md) and Desktop */}
            <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-6">
              
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 hidden lg:block"></div>

              {/* Profile - Tablet & Desktop */}
              {user ? (
                <div className="relative group hidden md:block">
                   <Link to="/dashboard" className="flex flex-col items-center cursor-pointer group-hover:text-indigo-600 transition-colors">
                     <UserIcon className="h-5 w-5 mb-0.5" />
                     <span className="hidden lg:block text-[10px] font-bold uppercase tracking-wide">Profile</span>
                   </Link>
                   {/* Dropdown only on desktop */}
                   <div className="hidden lg:block absolute right-0 w-64 pt-4 origin-top-right opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                     <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl overflow-hidden">
                       <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
                         <p className="text-sm font-bold text-gray-900 dark:text-white truncate">Hello, {user.name}</p>
                       </div>
                       <Link to="/dashboard" className="block px-6 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">My Dashboard</Link>
                       <button onClick={handleLogout} className="w-full text-left px-6 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center">
                            <LogOut className="w-4 h-4 mr-2" /> Sign out
                       </button>
                     </div>
                   </div>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
                  <button onClick={openLoginModal} className="text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-indigo-600">Login</button>
                  <button onClick={openLoginModal} className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-bold shadow-md hover:bg-indigo-700">Sign Up</button>
                </div>
              )}

              {/* Wishlist - RESPONSIVE FIX: Visible on md+ (Tablet/Desktop) */}
              <a 
                href="/dashboard?tab=wishlist" 
                onClick={(e) => handleProtectedAction(e, '/dashboard?tab=wishlist')}
                className="hidden md:flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative"
              >
                 <Heart className="h-6 w-6 lg:h-5 lg:w-5 mb-0.5" />
                 <span className="hidden lg:block text-[10px] font-bold uppercase tracking-wide">Wishlist</span>
                 {wishlist.length > 0 && (
                   <span className="absolute top-0 right-1 lg:right-0 h-2 w-2 bg-pink-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
                 )}
              </a>

              {/* Cart - Always Visible (with count) */}
              <a 
                href="/cart"
                onClick={(e) => handleProtectedAction(e, '/cart')}
                className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative pl-1"
              >
                <div className="relative">
                  <ShoppingBag className="h-6 w-6 lg:h-5 lg:w-5 mb-0.5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center ring-2 ring-white dark:ring-gray-900">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span className="hidden lg:block text-[10px] font-bold uppercase tracking-wide">Bag</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden absolute top-20 left-0 w-full bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 overflow-hidden shadow-xl"
            >
               <div className="p-4 space-y-6">
                  {/* Mobile Search */}
                  <div className="relative md:hidden">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search..." 
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm"
                      value={searchQuery}
                      onChange={handleSearch}
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    {['Men', 'Women', 'Kids', 'Accessories'].map((cat) => (
                      <Link 
                        key={cat}
                        to={`/shop?category=${cat}`} 
                        onClick={() => setIsMenuOpen(false)} 
                        className="px-4 py-3 rounded-lg text-lg font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        {cat}
                      </Link>
                    ))}
                    {/* Mobile Wishlist Link (if hidden on header) */}
                    <a 
                      href="/dashboard?tab=wishlist" 
                      onClick={(e) => { setIsMenuOpen(false); handleProtectedAction(e, '/dashboard?tab=wishlist'); }}
                      className="px-4 py-3 rounded-lg text-lg font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center justify-between md:hidden"
                    >
                      <span>Wishlist</span>
                      {wishlist.length > 0 && <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded-full">{wishlist.length}</span>}
                    </a>
                  </div>
                  
                  <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
                    {user ? (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 px-4">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </div>
                        <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">My Dashboard</Link>
                        <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50">Log Out</button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3 px-4">
                         <button 
                            onClick={() => { setIsMenuOpen(false); openLoginModal(); }}
                            className="w-full py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-center font-bold"
                         >
                           Log in
                         </button>
                         <button 
                            onClick={() => { setIsMenuOpen(false); openLoginModal(); }}
                            className="w-full py-3 bg-indigo-600 rounded-lg text-center font-bold text-white"
                         >
                           Sign Up
                         </button>
                      </div>
                    )}
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      <AiStylist />
      
      {/* Footer... (Same as before) */}
      <footer className="bg-gray-900 text-white pt-20 pb-10 border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px]">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             <div><h3 className="text-2xl font-serif font-bold mb-4">Desi Flexxs</h3><p className="text-gray-400">Premium Fashion for Everyone.</p></div>
             <div><h4 className="font-bold mb-4">Shop</h4><ul className="text-gray-400 space-y-2"><li>Men</li><li>Women</li><li>Kids</li></ul></div>
             <div><h4 className="font-bold mb-4">Support</h4><ul className="text-gray-400 space-y-2"><li>Contact</li><li>FAQ</li><li>Shipping</li></ul></div>
             <div><h4 className="font-bold mb-4">Stay Connected</h4><p className="text-gray-400 mb-2">Subscribe to our newsletter.</p></div>
           </div>
           <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">&copy; 2024 Desi Flexxs. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};