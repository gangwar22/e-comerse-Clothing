import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight, Star } from 'lucide-react';
import { MOCK_BANNERS } from '../constants';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { products } = useApp();
  const featuredProducts = products.filter(p => p.rating > 4).slice(0, 8); // Show 8 items on desktop

  // Specific images for category cards
  const categoryImages: Record<string, string> = {
    'Men': 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=800&q=80',
    'Women': 'https://images.unsplash.com/photo-1503342217505-b0815a046baf?auto=format&fit=crop&w=800&q=80',
    'Accessories': 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=800&q=80'
  };

  return (
    <div className="pb-20 bg-white dark:bg-gray-900">
      
      {/* Desktop Hero Section */}
      <section className="relative w-full h-[500px] lg:h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={MOCK_BANNERS[0].image} 
            alt="Hero" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] h-full flex items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1 mb-6 border border-white/30 rounded-full text-sm font-semibold uppercase tracking-wider backdrop-blur-sm">
              New Season 2024
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-2xl">
              {MOCK_BANNERS[0].title}
            </h1>
            <p className="text-xl lg:text-2xl mb-10 font-light text-gray-100 max-w-lg leading-relaxed">
              {MOCK_BANNERS[0].subtitle}. Discover the latest trends in fashion with our premium collection.
            </p>
            <div className="flex gap-4">
              <Link 
                to="/shop" 
                className="inline-flex items-center px-10 py-4 border border-transparent text-lg font-bold rounded-full text-gray-900 bg-white hover:bg-gray-100 transition-all shadow-lg hover:scale-105"
              >
                {MOCK_BANNERS[0].cta} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/shop?category=Men" 
                className="inline-flex items-center px-10 py-4 border border-white text-lg font-bold rounded-full text-white hover:bg-white hover:text-gray-900 transition-all"
              >
                View Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] py-20">
        <div className="flex justify-between items-end mb-10">
           <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Shop by Category</h2>
           <Link to="/shop" className="hidden md:flex items-center text-lg font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 transition-colors">
             See All Categories <ArrowRight className="ml-2 h-5 w-5" />
           </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {['Men', 'Women', 'Accessories'].map((cat, idx) => (
            <Link to={`/shop?category=${cat}`} key={idx} className="group relative rounded-2xl overflow-hidden h-96 lg:h-[500px] shadow-lg cursor-pointer">
              <img 
                src={categoryImages[cat]} 
                alt={cat} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 p-8 lg:p-10 w-full transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                <h3 className="text-4xl font-bold text-white mb-2 font-serif">{cat}</h3>
                <p className="text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">Discover 1000+ new styles</p>
                <span className="inline-flex items-center text-white font-bold uppercase tracking-wider border-b-2 border-white pb-1 group-hover:border-indigo-400 group-hover:text-indigo-300 transition-colors">
                  Shop Now <ArrowRight className="ml-3 h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 dark:bg-gray-800/50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px]">
          <div className="text-center mb-16">
             <span className="text-indigo-600 dark:text-indigo-400 font-bold tracking-wider uppercase">Selection</span>
             <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4 font-serif">Trending Now</h2>
             <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Handpicked essentials for your wardrobe this season.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
            {featuredProducts.length > 0 ? featuredProducts.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 flex flex-col h-full overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden bg-gray-200 dark:bg-gray-700 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.isNew && (
                    <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">New</span>
                  )}
                  {/* Hover Quick Actions could go here */}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="mb-2">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
                  </div>
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <div className="flex items-center text-yellow-500 mb-1">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="text-xs font-bold text-gray-600 dark:text-gray-300 ml-1">{product.rating.toFixed(1)}</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">${product.price}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                       <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              // Loading skeletons
              Array.from({length:5}).map((_, i) => (
                <div key={i} className="animate-pulse bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                  <div className="bg-gray-200 dark:bg-gray-700 aspect-[3/4] mb-4 rounded-lg" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 w-3/4 mb-2 rounded" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 w-1/2 rounded" />
                </div>
              ))
            )}
          </div>
          
          <div className="mt-16 text-center">
             <Link to="/shop" className="inline-flex items-center px-10 py-4 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white font-bold rounded-full hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all uppercase tracking-wider text-sm">
                View All Products
             </Link>
          </div>
        </div>
      </section>
      
      {/* Large Banner Promo */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] py-20">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
           <img 
            src="https://images.unsplash.com/photo-1565440962783-f87efdea99fd?auto=format&fit=crop&w=1600&q=80" 
            alt="Sale" 
            loading="lazy"
            className="w-full h-full object-cover" 
           />
           <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-transparent flex items-center p-12 lg:p-24">
             <div className="max-w-xl text-white">
                <span className="text-indigo-300 font-bold uppercase tracking-widest text-sm mb-4 block">Limited Time Offer</span>
                <h2 className="text-5xl lg:text-7xl font-extrabold mb-6 font-serif">Summer <br/>Clearance</h2>
                <p className="text-xl text-indigo-100 mb-10 leading-relaxed">
                  Upgrade your wardrobe with premium styles at unbeatable prices. Up to 50% off on selected summer favorites.
                </p>
                <Link to="/shop" className="inline-block bg-white text-indigo-900 px-10 py-4 rounded-full font-bold hover:bg-indigo-50 shadow-xl transition-transform hover:scale-105">
                  Shop The Sale
                </Link>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};