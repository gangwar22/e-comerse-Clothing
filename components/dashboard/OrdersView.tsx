import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Package, ChevronRight, XCircle, Clock, Truck, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { Order } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

export const OrdersView: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Use live data from context if selected
  const activeOrder = selectedOrder ? orders.find(o => o.id === selectedOrder.id) || selectedOrder : null;

  const handleCancelOrder = (orderId: string) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      updateOrderStatus(orderId, 'Cancelled');
    }
  };

  const getTimelineStatus = (currentStatus: Order['status']) => {
    if (currentStatus === 'Cancelled') return { width: '100%', color: 'bg-red-500', isCancelled: true };
    let width = '0%';
    if (currentStatus === 'Processing') width = '10%';
    if (currentStatus === 'Shipped') width = '50%';
    if (currentStatus === 'Delivered') width = '100%';
    return { width, color: 'bg-indigo-600', isCancelled: false };
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 min-h-[500px]">
      <AnimatePresence mode="wait">
        {activeOrder ? (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-6"
          >
            <div className="flex items-center mb-6">
              <button 
                onClick={() => setSelectedOrder(null)} 
                className="mr-3 p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-bold">Order Details #{activeOrder.id}</h2>
            </div>

            {/* Timeline */}
            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
               {(() => {
                  const { width, color, isCancelled } = getTimelineStatus(activeOrder.status);
                  if (isCancelled) return <div className="text-red-600 font-bold flex items-center"><AlertCircle className="mr-2"/> Order Cancelled</div>;
                  return (
                    <div className="relative pt-2 pb-2 mx-4">
                      <div className="h-2 bg-gray-200 rounded-full absolute top-1/2 left-0 right-0 -translate-y-1/2 -z-10"></div>
                      <div className={`h-2 ${color} rounded-full absolute top-1/2 left-0 -translate-y-1/2 -z-10 transition-all duration-700`} style={{ width }}></div>
                      <div className="flex justify-between text-sm font-medium text-gray-500 relative">
                        {['Processing', 'Shipped', 'Delivered'].map(step => (
                          <div key={step} className="flex flex-col items-center bg-gray-50 px-2">
                             <div className={`w-3 h-3 rounded-full mb-1 ${activeOrder.status === step || (step === 'Processing' && activeOrder.status !== 'Cancelled') || (step === 'Shipped' && activeOrder.status === 'Delivered') ? 'bg-indigo-600' : 'bg-gray-300'}`}></div>
                             <span className={activeOrder.status === step ? 'text-indigo-600' : ''}>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
               })()}
            </div>

            {/* Items */}
            <div className="space-y-4 mb-6">
              {activeOrder.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded border" />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.selectedColor} / {item.selectedSize} / Qty: {item.quantity}</p>
                    <p className="font-medium mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t pt-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Placed on: {activeOrder.date}</p>
                {activeOrder.status === 'Processing' && (
                  <button onClick={() => handleCancelOrder(activeOrder.id)} className="text-red-500 text-sm font-medium hover:underline mt-1">
                    Cancel Order
                  </button>
                )}
              </div>
              <div className="text-right">
                <p className="text-gray-500">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">${activeOrder.total.toFixed(2)}</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="divide-y divide-gray-100"
          >
            <div className="p-6 border-b border-gray-100">
               <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
            </div>
            {orders.length === 0 ? (
               <div className="p-12 text-center text-gray-500">No orders found.</div>
            ) : (
               orders.map(order => (
                 <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row justify-between items-center group cursor-pointer" onClick={() => setSelectedOrder(order)}>
                    <div className="flex items-center space-x-4 w-full sm:w-auto mb-4 sm:mb-0">
                       <div className={`p-3 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-indigo-100 text-indigo-600'}`}>
                          <Package className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="font-bold text-gray-900">Order #{order.id}</p>
                          <p className="text-sm text-gray-500">{order.items.length} items • ${order.total.toFixed(2)}</p>
                          <p className="text-xs text-gray-400 mt-1">{order.date}</p>
                       </div>
                    </div>
                    <div className="flex items-center w-full sm:w-auto justify-between sm:justify-end">
                       <span className={`px-3 py-1 rounded-full text-xs font-bold mr-4 ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                          order.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 
                          'bg-yellow-100 text-yellow-700'
                       }`}>
                         {order.status}
                       </span>
                       <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                    </div>
                 </div>
               ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};