import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Filter, ChevronDown, SlidersHorizontal, X, Grid, List } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

export const ProductList: React.FC = () => {
  const { products, requireAuth } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [filteredProducts, setFilteredProducts] = useState(products);
  
  // Initialize from URL param or default to 'All'
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState(500);
  const [sortOption, setSortOption] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  // Sync state with URL when it changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  useEffect(() => {
    let result = [...products];

    // Filter Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter Price
    result = result.filter(p => p.price <= priceRange);

    // Search Query (from URL)
    const query = searchParams.get('q');
    if (query) {
       result = result.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }

    // Sort
    switch (sortOption) {
      case 'low-high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'high-low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result = result.filter(p => p.isNew).concat(result.filter(p => !p.isNew));
        break;
      default:
        // Default ranking
        break;
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, priceRange, sortOption, searchParams]);

  // Handler for viewing details (public access)
  const handleViewDetails = (id: string) => {
    navigate(`/product/${id}`);
  };

  const FilterContent = () => (
    <div className="space-y-10 text-gray-900 dark:text-gray-100">
      <div>
        <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Categories</h3>
        <div className="space-y-4">
          {CATEGORIES.map(cat => (
            <label key={cat} className="flex items-center cursor-pointer group py-1">
              <div className={`w-5 h-5 rounded border flex items-center justify-center mr-4 transition-all duration-200 ${selectedCategory === cat ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400'}`}>
                {selectedCategory === cat && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <input 
                type="radio" 
                name="category" 
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(cat)}
                className="sr-only"
              />
              <span className={`text-base ${selectedCategory === cat ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 font-medium'}`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
         <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Price Range</h3>
         <div className="px-1">
            <input 
              type="range" 
              min="0" 
              max="500" 
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-sm font-medium text-gray-900 dark:text-gray-200 mt-4">
               <span>$0</span>
               <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md text-gray-600 dark:text-gray-300">Max: ${priceRange}</span>
            </div>
         </div>
      </div>
      
      {/* Placeholder for more filters */}
      <div>
         <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Availability</h3>
         <div className="space-y-3">
             <label className="flex items-center cursor-pointer"><input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-3 h-4 w-4" /> <span className="text-gray-600 dark:text-gray-400 text-sm">In Stock</span></label>
             <label className="flex items-center cursor-pointer"><input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-3 h-4 w-4" /> <span className="text-gray-600 dark:text-gray-400 text-sm">New Arrivals</span></label>
         </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* Title Header */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] text-center">
           <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight font-serif mb-3">
              {selectedCategory === 'All' ? 'All Collections' : `${selectedCategory} Collection`}
           </h1>
           <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
             Explore our latest arrivals and premium selections designed for modern living.
           </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] py-12">
        
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 pb-6 border-b border-gray-100 dark:border-gray-800 sticky top-20 z-10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm lg:static lg:bg-transparent">
           <div className="flex items-center">
              <span className="text-gray-500 dark:text-gray-400 font-medium">
                 Showing <span className="text-gray-900 dark:text-white font-bold">{filteredProducts.length}</span> results
              </span>
           </div>

           <div className="mt-4 sm:mt-0 flex gap-4">
              <button 
                className="lg:hidden flex-1 flex items-center justify-center px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm"
                onClick={() => setShowFilters(true)}
              >
                <Filter className="w-4 h-4 mr-2" /> Filters
              </button>

              <div className="relative flex-1 sm:flex-none sm:w-56 group">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SlidersHorizontal className="h-4 w-4 text-gray-400" />
                 </div>
                 <select 
                   value={sortOption}
                   onChange={(e) => setSortOption(e.target.value)}
                   className="block w-full pl-10 pr-10 py-2.5 text-sm font-medium border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white cursor-pointer hover:border-gray-400 transition-colors appearance-none"
                 >
                   <option value="popular">Most Popular</option>
                   <option value="newest">Newest First</option>
                   <option value="low-high">Price: Low to High</option>
                   <option value="high-low">Price: High to Low</option>
                 </select>
                 <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                   <ChevronDown className="h-4 w-4 text-gray-400" />
                 </div>
              </div>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-12">
          
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-72 flex-shrink-0 sticky top-32 self-start h-[calc(100vh-8rem)] overflow-y-auto pr-4 scrollbar-hide">
            <FilterContent />
          </div>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {showFilters && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowFilters(false)}
                  className="fixed inset-0 bg-black/50 z-50 lg:hidden backdrop-blur-sm"
                />
                <motion.div 
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="fixed inset-y-0 right-0 w-80 bg-white dark:bg-gray-900 z-50 lg:hidden shadow-2xl p-6 overflow-y-auto"
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
                    <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500 dark:text-gray-400">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <FilterContent />
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="w-full mt-8 bg-indigo-600 text-white py-3.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg"
                  >
                    Show {filteredProducts.length} Results
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Product Grid - 4 Columns on Large Desktop */}
          <div className="flex-1">
             <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8">
                {filteredProducts.map(product => (
                  <div key={product.id} className="group flex flex-col h-full bg-transparent">
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden relative mb-4 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />
                        {/* Overlay Action */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                        
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-white/70 dark:bg-black/70 flex items-center justify-center backdrop-blur-[1px]">
                            <span className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 text-xs font-bold uppercase tracking-wider">Out of Stock</span>
                          </div>
                        )}
                        {product.isNew && product.inStock && (
                          <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-sm backdrop-blur-sm">New</span>
                        )}
                        
                        {/* Quick add button (desktop only on hover) */}
                        <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100 hidden lg:block">
                           <button 
                              onClick={(e) => { e.preventDefault(); handleViewDetails(product.id); }}
                              className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold py-2 rounded shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 text-sm"
                           >
                              View Details
                           </button>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-base text-gray-900 dark:text-white font-medium line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-1">{product.name}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">{product.category}</p>
                        <div className="flex items-center justify-between mt-auto">
                           <p className="text-lg font-bold text-gray-900 dark:text-white">${product.price}</p>
                           {/* Color Dots */}
                           <div className="flex -space-x-1">
                              {product.colors.slice(0,3).map((c, i) => (
                                <div key={i} className="w-3 h-3 rounded-full border border-gray-200" style={{backgroundColor: c.toLowerCase()}} />
                              ))}
                           </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
                
                {filteredProducts.length === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
                    <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-full mb-6">
                       <Filter className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">No products found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-md">We couldn't find any products matching your current filters. Try adjusting your price range or category.</p>
                    <button 
                       onClick={() => { setSelectedCategory('All'); setPriceRange(500); }}
                       className="mt-8 px-6 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-bold hover:opacity-90 transition-opacity"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};