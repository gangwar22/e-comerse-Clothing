import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, user } = useApp();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax - discount;

  const applyCoupon = () => {
    if (coupon === 'WELCOME20') {
      setDiscount(subtotal * 0.2);
    } else {
      alert('Invalid coupon code');
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center bg-white dark:bg-gray-900">
        <div className="bg-indigo-50 dark:bg-gray-800 p-8 rounded-full mb-6 animate-pulse">
          <ShoppingBag className="w-16 h-16 text-indigo-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Your Cart is Empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm text-lg">Looks like you haven't added anything yet. Discover our latest collections.</p>
        <Link to="/shop" className="bg-indigo-600 text-white px-10 py-4 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30 transform hover:-translate-y-1">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px]">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-serif">Shopping Bag ({cart.length} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Cart Items List - Left Side */}
          <div className="lg:col-span-8">
             <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
               <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                 {cart.map((item) => (
                   <li key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="p-6 lg:p-8 flex flex-col sm:flex-row gap-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <Link to={`/product/${item.id}`} className="h-32 w-32 sm:h-40 sm:w-40 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-600">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-500" />
                      </Link>
                      
                      <div className="flex-1 flex flex-col justify-between">
                         <div className="flex justify-between items-start">
                           <div>
                             <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1"><Link to={`/product/${item.id}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{item.name}</Link></h3>
                             <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-3">
                               <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full border" style={{backgroundColor: item.selectedColor.toLowerCase()}}></span> {item.selectedColor}</span>
                               <span className="w-px h-3 bg-gray-300"></span>
                               <span>Size: {item.selectedSize}</span>
                             </p>
                           </div>
                           <p className="text-xl font-bold text-gray-900 dark:text-white">${item.price}</p>
                         </div>

                         <div className="flex items-end justify-between mt-6">
                            <div className="flex items-center gap-6">
                               <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 h-10">
                                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-l-lg h-full transition-colors flex items-center justify-center"><Minus className="h-3 w-3 text-gray-600 dark:text-gray-300" /></button>
                                  <span className="px-3 text-sm font-bold w-10 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-r-lg h-full transition-colors flex items-center justify-center"><Plus className="h-3 w-3 text-gray-600 dark:text-gray-300" /></button>
                               </div>
                               <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-500 hover:text-red-700 dark:hover:text-red-400 font-bold uppercase tracking-wider transition-colors flex items-center gap-1">
                                 <Trash2 className="h-4 w-4" /> Remove
                               </button>
                            </div>
                         </div>
                      </div>
                   </li>
                 ))}
               </ul>
             </div>
             
             <div className="mt-8 flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm gap-2">
               <ShieldCheck className="h-5 w-5" /> Safe and Secure Payments. 100% Authentic Products.
             </div>
          </div>

          {/* Right Side - Sticky Summary */}
          <div className="lg:col-span-4">
             <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 sticky top-28">
               <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider">Order Summary</h2>
               
               <div className="space-y-4 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between text-base text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base text-gray-600 dark:text-gray-400">
                    <span>Shipping Estimate</span>
                    <span className="font-medium text-gray-900 dark:text-white">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-base text-gray-600 dark:text-gray-400">
                    <span>Tax Estimate</span>
                    <span className="font-medium text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-base text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 p-2 rounded-lg">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
               </div>

               {/* Coupon */}
               <div className="mb-6">
                 <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Promo Code</label>
                 <div className="flex gap-2">
                   <input 
                     type="text" 
                     value={coupon}
                     onChange={(e) => setCoupon(e.target.value)}
                     placeholder="WELCOME20" 
                     className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2.5 border focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white uppercase font-bold"
                   />
                   <button onClick={applyCoupon} className="bg-gray-900 dark:bg-gray-600 text-white px-6 py-2.5 rounded-lg hover:bg-black dark:hover:bg-gray-500 font-bold transition-colors">Apply</button>
                 </div>
               </div>
               
               <div className="flex justify-between items-end mb-8">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">Total Amount</span>
                  <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">${total.toFixed(2)}</span>
               </div>

               <button 
                 onClick={() => navigate('/checkout')}
                 className="w-full bg-indigo-600 border border-transparent rounded-lg py-4 px-4 text-lg font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-xl shadow-indigo-200 dark:shadow-none transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
               >
                 Checkout Securely <ArrowRight className="h-5 w-5" />
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};