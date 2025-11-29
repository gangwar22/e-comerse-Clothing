import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, User as UserIcon, Menu, X, Search, LogOut } from 'lucide-react';
import { AiStylist } from './AiStylist';

export const Layout: React.FC = () => {
  const { cart, wishlist, user, logout, searchQuery, setSearchQuery, products } = useApp();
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

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-indigo-600 tracking-tighter">LuxeThread</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6 lg:space-x-8">
              <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition">Home</Link>
              <Link to="/shop?category=Men" className="text-gray-600 hover:text-indigo-600 font-medium transition">Men</Link>
              <Link to="/shop?category=Women" className="text-gray-600 hover:text-indigo-600 font-medium transition">Women</Link>
              <Link to="/shop?category=Kids" className="text-gray-600 hover:text-indigo-600 font-medium transition">Kids</Link>
              <Link to="/shop?category=Accessories" className="text-gray-600 hover:text-indigo-600 font-medium transition">Accessories</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-red-500 hover:text-red-700 font-medium transition">Admin</Link>
              )}
            </div>

            {/* Search Bar */}
            <div className="hidden md:block flex-1 max-w-sm lg:max-w-md mx-4 lg:mx-8 relative">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:bg-white focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={handleSearch}
                />
              </div>
              {suggestions.length > 0 && (
                <div className="absolute mt-1 w-full bg-white shadow-lg rounded-md py-1 z-50 border border-gray-100">
                  {suggestions.map(p => (
                    <div 
                      key={p.id} 
                      className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
                      onClick={() => {
                        navigate(`/product/${p.id}`);
                        setSuggestions([]);
                        setSearchQuery('');
                      }}
                    >
                      {p.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="text-gray-400 hover:text-indigo-600 relative">
                 <Heart className="h-6 w-6" />
                 {wishlist.length > 0 && (
                   <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                     {wishlist.length}
                   </span>
                 )}
              </Link>

              <Link to="/cart" className="text-gray-400 hover:text-indigo-600 relative">
                <ShoppingBag className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="relative group">
                   <button className="flex items-center text-gray-400 hover:text-indigo-600 focus:outline-none">
                     <UserIcon className="h-6 w-6" />
                   </button>
                   <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                     <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">Signed in as <br/><span className="font-bold">{user.name}</span></div>
                     <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Dashboard</Link>
                     <button onClick={logout} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                        <LogOut className="h-4 w-4 mr-2" /> Sign out
                     </button>
                   </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2 md:space-x-3">
                  <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Login</Link>
                  <Link 
                    to="/login" 
                    className="hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
              
              <div className="md:hidden flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-400 hover:text-gray-500">
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
             <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Home</Link>
              <Link to="/shop?category=Men" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Men</Link>
              <Link to="/shop?category=Women" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Women</Link>
              <Link to="/shop?category=Kids" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Kids</Link>
              <Link to="/shop?category=Accessories" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Accessories</Link>
              
              {!user && (
                 <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-indigo-600 hover:bg-indigo-50">Sign Up</Link>
              )}
             </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* AI Stylist Widget */}
      <AiStylist />

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold tracking-tighter">LuxeThread</h3>
              <p className="text-gray-400 text-sm">Elevating your style with premium quality fashion and sustainable practices.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/shop" className="hover:text-white">New Arrivals</Link></li>
                <li><Link to="/shop?category=Men" className="hover:text-white">Men</Link></li>
                <li><Link to="/shop?category=Women" className="hover:text-white">Women</Link></li>
                <li><Link to="/shop?category=Accessories" className="hover:text-white">Accessories</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Customer Care</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-white">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
               <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
               <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
               <div className="flex">
                 <input type="email" placeholder="Enter your email" className="bg-gray-800 text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                 <button className="bg-indigo-600 px-4 py-2 rounded-r-md hover:bg-indigo-700">Sub</button>
               </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} LuxeThread. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};