import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Navigate } from 'react-router-dom';
import { User, MapPin, Package, LogOut, Menu, X, ChevronRight } from 'lucide-react';
import { ProfileView } from '../components/dashboard/ProfileView';
import { AddressView } from '../components/dashboard/AddressView';
import { OrdersView } from '../components/dashboard/OrdersView';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'profile' | 'addresses' | 'orders';

export const Dashboard: React.FC = () => {
  const { user, logout } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!user) return <Navigate to="/login" />;

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'addresses', label: 'My Addresses', icon: MapPin },
    { id: 'orders', label: 'My Orders', icon: Package },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return <ProfileView />;
      case 'addresses': return <AddressView />;
      case 'orders': return <OrdersView />;
      default: return <ProfileView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header for Sidebar Toggle */}
      <div className="lg:hidden bg-white border-b p-4 flex justify-between items-center sticky top-16 z-30">
        <span className="font-bold text-gray-800">Dashboard Menu</span>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-gray-100 rounded-md">
           {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className={`
            lg:w-72 flex-shrink-0 space-y-2
            ${isSidebarOpen ? 'block' : 'hidden lg:block'}
          `}>
             {/* User Welcome Card */}
             <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  {user.profileImage ? (
                    <img src={user.profileImage} alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-full h-full p-2 text-gray-400" />
                  )}
                </div>
                <div className="overflow-hidden">
                   <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Hello,</p>
                   <p className="font-bold text-gray-900 truncate">{user.name}</p>
                </div>
             </div>

             {/* Navigation */}
             <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
               {menuItems.map((item) => (
                 <button
                   key={item.id}
                   onClick={() => { setActiveTab(item.id as Tab); setIsSidebarOpen(false); }}
                   className={`w-full flex items-center justify-between px-6 py-4 text-sm font-medium transition-all duration-200 ${
                     activeTab === item.id 
                       ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600' 
                       : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'
                   }`}
                 >
                   <div className="flex items-center">
                     <item.icon className={`w-5 h-5 mr-3 ${activeTab === item.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                     {item.label}
                   </div>
                   {activeTab === item.id && <ChevronRight className="w-4 h-4" />}
                 </button>
               ))}
               <div className="border-t border-gray-100 my-1"></div>
               <button
                 onClick={logout}
                 className="w-full flex items-center px-6 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
               >
                 <LogOut className="w-5 h-5 mr-3" />
                 Logout
               </button>
             </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
             <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderContent()}
                </motion.div>
             </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};