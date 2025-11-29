import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, MapPin, Trash2, Edit2, CheckCircle, Home, Briefcase, Map } from 'lucide-react';
import { Address } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

const initialFormState: Omit<Address, 'id'> = {
  fullName: '',
  phone: '',
  zip: '',
  state: '',
  city: '',
  street: '',
  landmark: '',
  type: 'Home',
  isDefault: false
};

export const AddressView: React.FC = () => {
  const { user, addUserAddress, updateUserAddress, deleteUserAddress, setDefaultAddress } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Address, 'id'>>(initialFormState);
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(initialFormState);
    setShowModal(true);
  };

  const handleOpenEdit = (addr: Address) => {
    setEditingId(addr.id);
    setFormData({
      fullName: addr.fullName,
      phone: addr.phone,
      zip: addr.zip,
      state: addr.state,
      city: addr.city,
      street: addr.street,
      landmark: addr.landmark || '',
      type: addr.type,
      isDefault: addr.isDefault
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await updateUserAddress(editingId, formData);
      } else {
        await addUserAddress(formData);
      }
      setShowModal(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      await deleteUserAddress(id);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">My Addresses</h2>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5 mr-1" /> Add New Address
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {user.addresses.map((addr) => (
            <motion.div 
              key={addr.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`bg-white p-6 rounded-lg border-2 relative transition-all duration-200 ${
                addr.isDefault ? 'border-indigo-500 shadow-md' : 'border-transparent shadow-sm hover:border-gray-200'
              }`}
            >
              {addr.isDefault && (
                <span className="absolute top-4 right-4 bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" /> Default
                </span>
              )}

              <div className="flex items-center space-x-2 mb-3">
                <span className="bg-gray-100 p-1.5 rounded text-gray-600">
                  {addr.type === 'Home' ? <Home className="w-4 h-4" /> : 
                   addr.type === 'Work' ? <Briefcase className="w-4 h-4" /> : 
                   <Map className="w-4 h-4" />}
                </span>
                <span className="font-bold text-gray-800">{addr.type}</span>
              </div>

              <div className="space-y-1 text-sm text-gray-600 mb-6">
                <p className="font-semibold text-gray-900 text-base">{addr.fullName}</p>
                <p>{addr.street}</p>
                <p>{addr.city}, {addr.state} - {addr.zip}</p>
                {addr.landmark && <p className="text-gray-500 italic">Landmark: {addr.landmark}</p>}
                <p className="pt-2 font-medium text-gray-800">Phone: {addr.phone}</p>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => handleOpenEdit(addr)}
                  className="flex-1 text-indigo-600 hover:bg-indigo-50 py-1.5 rounded text-sm font-medium transition-colors"
                >
                  Edit
                </button>
                <div className="w-px h-4 bg-gray-300"></div>
                <button 
                  onClick={() => handleDelete(addr.id)}
                  className="flex-1 text-red-500 hover:bg-red-50 py-1.5 rounded text-sm font-medium transition-colors"
                >
                  Delete
                </button>
                {!addr.isDefault && (
                  <>
                    <div className="w-px h-4 bg-gray-300"></div>
                    <button 
                      onClick={() => setDefaultAddress(addr.id)}
                      className="flex-1 text-gray-500 hover:text-gray-900 py-1.5 rounded text-sm font-medium transition-colors"
                    >
                      Set Default
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {user.addresses.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No addresses found. Add a new one to get started.</p>
        </div>
      )}

      {/* Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">
                {editingId ? 'Edit Address' : 'Add New Address'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <span className="sr-only">Close</span>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input type="text" required value={formData.zip} onChange={e => setFormData({...formData, zip: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <input type="text" required value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input type="text" required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Landmark (Optional)</label>
                  <input type="text" value={formData.landmark} onChange={e => setFormData({...formData, landmark: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                  <textarea required rows={2} value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"></textarea>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address Type</label>
                  <div className="flex space-x-4">
                    {['Home', 'Work', 'Other'].map((type) => (
                      <label key={type} className={`flex items-center cursor-pointer border rounded-lg px-4 py-2 transition-all ${formData.type === type ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}>
                         <input type="radio" name="addrType" className="sr-only" checked={formData.type === type} onChange={() => setFormData({...formData, type: type as any})} />
                         <span className="font-medium">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" checked={formData.isDefault} onChange={e => setFormData({...formData, isDefault: e.target.checked})} className="rounded text-indigo-600 focus:ring-indigo-500" />
                    <span className="text-gray-700">Make this my default address</span>
                  </label>
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-gray-100 mt-4">
                 <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">Cancel</button>
                 <button type="submit" disabled={loading} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm disabled:opacity-50">
                    {loading ? 'Saving...' : 'Save Address'}
                 </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};