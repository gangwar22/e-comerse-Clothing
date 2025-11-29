import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight, Star } from 'lucide-react';
import { MOCK_BANNERS } from '../constants';

export const Home: React.FC = () => {
  const { products } = useApp();
  const featuredProducts = products.filter(p => p.rating > 4).slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <div className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={MOCK_BANNERS[0].image} 
            alt="Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-xl text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 animate-in slide-in-from-left duration-700">
              {MOCK_BANNERS[0].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light text-gray-200">
              {MOCK_BANNERS[0].subtitle}
            </p>
            <Link 
              to="/shop" 
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-100 transition-colors"
            >
              {MOCK_BANNERS[0].cta} <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Men', 'Women', 'Accessories'].map((cat, idx) => (
            <Link to={`/shop?category=${cat}`} key={idx} className="group relative rounded-lg overflow-hidden h-80">
              <img 
                src={`https://picsum.photos/seed/${cat.toLowerCase()}/600/800`} 
                alt={cat} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white">{cat}</h3>
                <span className="text-white/80 group-hover:text-white flex items-center mt-2">
                  Explore <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
             <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
             <Link to="/shop" className="text-indigo-600 hover:text-indigo-700 font-medium">View All</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.length > 0 ? featuredProducts.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-[3/4] overflow-hidden bg-gray-200">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center group-hover:opacity-90 transition-opacity"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
                      <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                    </div>
                    <div className="flex items-center bg-green-50 px-2 py-0.5 rounded text-xs font-medium text-green-700">
                      <Star className="h-3 w-3 mr-1 fill-current" /> {product.rating.toFixed(1)}
                    </div>
                  </div>
                  <p className="mt-2 text-lg font-bold text-gray-900">${product.price}</p>
                </div>
              </Link>
            )) : (
              // Loading skeletons
              Array.from({length:4}).map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-lg p-4">
                  <div className="bg-gray-200 aspect-[3/4] mb-4 rounded" />
                  <div className="h-4 bg-gray-200 w-3/4 mb-2 rounded" />
                  <div className="h-4 bg-gray-200 w-1/2 rounded" />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Promo Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-2xl overflow-hidden shadow-xl sm:grid sm:grid-cols-2">
           <div className="p-8 sm:p-12 flex flex-col justify-center text-white">
              <h2 className="text-3xl font-extrabold mb-4">Summer Sale is Live!</h2>
              <p className="text-indigo-100 mb-8 text-lg">Get up to 50% off on selected summer favorites. Limited time only.</p>
              <Link to="/shop" className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-md font-bold hover:bg-gray-100 w-fit">
                Shop Sale
              </Link>
           </div>
           <div className="relative h-64 sm:h-auto">
             <img src="https://picsum.photos/seed/summer/800/600" alt="Sale" className="absolute inset-0 w-full h-full object-cover" />
           </div>
        </div>
      </div>
    </div>
  );
};