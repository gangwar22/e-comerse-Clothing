import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../constants';

export const ProductList: React.FC = () => {
  const { products } = useApp();
  const [searchParams] = useSearchParams();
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
        
        {/* Mobile Filter Toggle */}
        <button 
          className="md:hidden flex items-center justify-center w-full py-2 border border-gray-300 rounded mb-4"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4 mr-2" /> Filters
        </button>

        {/* Sidebar Filters */}
        <div className={`w-full md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'} space-y-8`}>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <span className="ml-2 text-gray-600">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
             <h3 className="text-lg font-bold text-gray-900 mb-4">Max Price: ${priceRange}</h3>
             <input 
               type="range" 
               min="0" 
               max="500" 
               value={priceRange} 
               onChange={(e) => setPriceRange(Number(e.target.value))}
               className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
             />
             <div className="flex justify-between text-xs text-gray-500 mt-2">
               <span>$0</span>
               <span>$500+</span>
             </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
           <div className="flex justify-between items-center mb-6">
             <h1 className="text-2xl font-bold text-gray-900">
               {selectedCategory === 'All' ? 'Shop All' : selectedCategory} ({filteredProducts.length})
             </h1>
             
             <div className="relative inline-block text-left">
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest First</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                </select>
             </div>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <Link to={`/product/${product.id}`} key={product.id} className="group relative bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[3/4] bg-gray-200 overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                        <span className="bg-red-600 text-white px-3 py-1 text-sm font-bold rounded">Out of Stock</span>
                      </div>
                    )}
                    {product.isNew && product.inStock && (
                      <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">NEW</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm text-gray-700 font-medium truncate">{product.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{product.category}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-lg font-bold text-gray-900">${product.price}</p>
                      {product.originalPrice && (
                        <p className="text-sm text-gray-400 line-through">${product.originalPrice}</p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
              
              {filteredProducts.length === 0 && (
                <div className="col-span-full text-center py-20 text-gray-500">
                  No products found matching your criteria.
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};