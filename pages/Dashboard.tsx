import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Navigate, useSearchParams } from 'react-router-dom';
import { User, MapPin, Package, LogOut, Menu, X, ChevronRight, LayoutDashboard, Heart } from 'lucide-react';
import { ProfileView } from '../components/dashboard/ProfileView';
import { AddressView } from '../components/dashboard/AddressView';
import { OrdersView } from '../components/dashboard/OrdersView';
import { WishlistView } from '../components/dashboard/WishlistView';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'profile' | 'addresses' | 'orders' | 'wishlist';

export const Dashboard: React.FC = () => {
  const { user, logout } = useApp();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<Tab>(() => {
    const tab = searchParams.get('tab');
    if (tab === 'wishlist' || tab === 'orders' || tab === 'addresses') {
      return tab as Tab;
    }
    return 'profile';
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && (tab === 'wishlist' || tab === 'orders' || tab === 'addresses' || tab === 'profile')) {
      setActiveTab(tab as Tab);
    }
  }, [searchParams]);

  if (!user) return <Navigate to="/login" />;

  const menuItems = [
    { id: 'profile', label: 'Profile Details', icon: User },
    { id: 'orders', label: 'Orders & Returns', icon: Package },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { id: 'wishlist', label: 'My Wishlist', icon: Heart },
  ];

  const SidebarContent = () => (
    <>
       <div className="p-8 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-md mb-4">
              {user.profileImage ? (
                <img src={user.profileImage} alt="User" className="w-full h-full object-cover" loading="lazy" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-indigo-100 dark:bg-gray-600 text-indigo-500 dark:text-gray-300">
                  <User className="w-10 h-10" />
                </div>
              )}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
          </div>
       </div>

       <div className="p-4 space-y-2">
         {menuItems.map((item) => (
           <button
             key={item.id}
             onClick={() => { setActiveTab(item.id as Tab); setIsSidebarOpen(false); }}
             className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-left transition-all duration-200 group ${
               activeTab === item.id 
                 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' 
                 : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
             }`}
           >
             <div className="flex items-center">
               <item.icon className={`w-5 h-5 mr-4 ${activeTab === item.id ? 'text-indigo-200' : 'text-gray-400 dark:text-gray-500 group-hover:text-indigo-600'}`} />
               <span className="font-bold text-sm">{item.label}</span>
             </div>
             {activeTab === item.id && <ChevronRight className="w-4 h-4 text-indigo-200" />}
           </button>
         ))}
         
         <div className="pt-6 mt-6 border-t border-gray-100 dark:border-gray-700">
           <button
             onClick={logout}
             className="w-full flex items-center px-5 py-3 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
           >
             <LogOut className="w-5 h-5 mr-4" />
             Sign Out
           </button>
         </div>
       </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="bg-indigo-600 dark:bg-indigo-900 h-60 w-full absolute top-0 left-0 z-0">
         <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] h-full flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-white mb-2">My Dashboard</h1>
            <p className="text-indigo-100">Manage your account, orders and wishlist.</p>
         </div>
      </div>

      <div className="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex justify-between items-center sticky top-20 z-30 shadow-sm relative mt-20 rounded-t-xl mx-4">
        <div className="flex items-center space-x-2">
           <LayoutDashboard className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
           <span className="font-bold text-gray-800 dark:text-white">Menu</span>
        </div>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-md">
           <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] relative z-10 pt-32 lg:pt-40">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <aside className="hidden lg:block w-80 flex-shrink-0 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden self-start sticky top-28">
             <SidebarContent />
          </aside>

          <AnimatePresence>
            {isSidebarOpen && (
              <>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm" />
                <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="fixed inset-y-0 left-0 w-80 bg-white dark:bg-gray-800 z-50 lg:hidden shadow-2xl overflow-y-auto">
                  <div className="flex justify-end p-4 border-b">
                     <button onClick={() => setIsSidebarOpen(false)}><X className="w-5 h-5" /></button>
                  </div>
                  <SidebarContent />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <main className="flex-1 min-w-0">
             <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6 lg:p-10 min-h-[600px]"
                >
                  {activeTab === 'profile' && <ProfileView />}
                  {activeTab === 'addresses' && <AddressView />}
                  {activeTab === 'orders' && <OrdersView />}
                  {activeTab === 'wishlist' && <WishlistView />}
                </motion.div>
             </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};