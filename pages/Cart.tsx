import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity } = useApp();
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

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="bg-indigo-600 text-white px-6 py-3 rounded-md font-medium hover:bg-indigo-700">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-8">
           <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
             <ul className="divide-y divide-gray-100">
               {cart.map((item) => (
                 <li key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="p-6 flex flex-col sm:flex-row sm:items-center">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                    </div>
                    
                    <div className="ml-4 flex-1 flex flex-col sm:flex-row sm:justify-between">
                       <div>
                         <h3 className="text-base font-medium text-gray-900"><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                         <p className="mt-1 text-sm text-gray-500">{item.selectedColor} | Size {item.selectedSize}</p>
                         <p className="mt-1 text-sm font-medium text-gray-900">${item.price}</p>
                       </div>

                       <div className="mt-4 sm:mt-0 flex items-center justify-between sm:space-x-6">
                          <div className="flex items-center border border-gray-300 rounded">
                             <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-100"><Minus className="h-4 w-4" /></button>
                             <span className="px-2 text-sm">{item.quantity}</span>
                             <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100"><Plus className="h-4 w-4" /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                            <Trash2 className="h-5 w-5" />
                          </button>
                       </div>
                    </div>
                 </li>
               ))}
             </ul>
           </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
           <div className="bg-gray-50 rounded-lg p-6">
             <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
             
             <div className="space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping Estimate</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <span>Order Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
             </div>

             <div className="mt-6">
               <div className="flex space-x-2">
                 <input 
                   type="text" 
                   value={coupon}
                   onChange={(e) => setCoupon(e.target.value)}
                   placeholder="Promo Code" 
                   className="flex-1 rounded-md border-gray-300 shadow-sm px-3 py-2 border focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                 />
                 <button onClick={applyCoupon} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 text-sm font-medium">Apply</button>
               </div>
             </div>

             <button 
               onClick={() => navigate('/checkout')}
               className="mt-6 w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex items-center justify-center"
             >
               Checkout <ArrowRight className="ml-2 h-5 w-5" />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};