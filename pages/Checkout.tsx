import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, placeOrder, user } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({
    street: user?.addresses[0]?.street || '',
    city: user?.addresses[0]?.city || '',
    state: user?.addresses[0]?.state || '',
    zip: user?.addresses[0]?.zip || ''
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + (subtotal * 0.08);

  const handlePlaceOrder = async () => {
    setLoading(true);
    await placeOrder({ address, total });
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8 flex items-center justify-center space-x-4">
        <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>1</div>
        <div className="h-1 w-12 bg-gray-200"></div>
        <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>2</div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        {step === 1 ? (
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center"><Truck className="mr-2" /> Shipping Address</h2>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
               <div className="sm:col-span-6">
                 <label className="block text-sm font-medium text-gray-700">Street Address</label>
                 <input 
                   type="text" 
                   value={address.street} 
                   onChange={e => setAddress({...address, street: e.target.value})}
                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                 />
               </div>
               <div className="sm:col-span-2">
                 <label className="block text-sm font-medium text-gray-700">City</label>
                 <input 
                   type="text" 
                   value={address.city} 
                   onChange={e => setAddress({...address, city: e.target.value})}
                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                 />
               </div>
               <div className="sm:col-span-2">
                 <label className="block text-sm font-medium text-gray-700">State</label>
                 <input 
                   type="text" 
                   value={address.state} 
                   onChange={e => setAddress({...address, state: e.target.value})}
                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                 />
               </div>
               <div className="sm:col-span-2">
                 <label className="block text-sm font-medium text-gray-700">ZIP</label>
                 <input 
                   type="text" 
                   value={address.zip} 
                   onChange={e => setAddress({...address, zip: e.target.value})}
                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                 />
               </div>
            </div>
            <button 
              onClick={() => setStep(2)}
              className="mt-6 w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
            >
              Continue to Payment
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center"><CreditCard className="mr-2" /> Payment Method</h2>
            
            <div className="space-y-4 mb-6">
              <div className="border p-4 rounded-md flex items-center cursor-pointer hover:border-indigo-500">
                <input type="radio" name="payment" defaultChecked className="h-4 w-4 text-indigo-600" />
                <span className="ml-3 font-medium">Credit Card (Mock)</span>
              </div>
              <div className="border p-4 rounded-md flex items-center cursor-pointer hover:border-indigo-500">
                <input type="radio" name="payment" className="h-4 w-4 text-indigo-600" />
                <span className="ml-3 font-medium">Cash on Delivery</span>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Total to Pay:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex space-x-3">
                 <button onClick={() => setStep(1)} className="flex-1 py-2 border border-gray-300 rounded text-gray-700">Back</button>
                 <button 
                   onClick={handlePlaceOrder}
                   disabled={loading}
                   className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                 >
                   {loading ? 'Processing...' : 'Place Order'}
                 </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};