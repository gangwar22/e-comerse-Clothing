import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const WishlistView: React.FC = () => {
  const { wishlist, products, toggleWishlist, addToCart } = useApp();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">My Wishlist ({wishlistProducts.length})</h2>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
          <Heart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Your wishlist is empty</h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8">Save items you love here to buy later.</p>
          <Link to="/shop" className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-colors">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {wishlistProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="relative aspect-[3/4]">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/60 rounded-full text-pink-500 hover:bg-white transition-colors shadow-sm"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-white/60 dark:bg-black/60 flex items-center justify-center">
                      <span className="bg-gray-900 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">Out of Stock</span>
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1 truncate">{product.name}</h3>
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-indigo-600 dark:text-indigo-400 font-bold">${product.price}</p>
                    <div className="flex gap-1">
                      {product.colors.slice(0, 3).map((c, i) => (
                        <div key={i} className="w-2 h-2 rounded-full border border-gray-300" style={{backgroundColor: c.toLowerCase()}} />
                      ))}
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => addToCart(product, 1, product.sizes[0], product.colors[0])}
                    disabled={!product.inStock}
                    className="w-full py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};