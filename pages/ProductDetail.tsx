import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Star, Truck, ShieldCheck, Heart, Share2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Product } from '../types';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist, requireAuth } = useApp();
  const [product, setProduct] = useState<Product | null>(null);
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const found = products.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setMainImage(found.image);
      setSelectedSize(found.sizes[0]);
      setSelectedColor(found.colors[0]);
    }
  }, [id, products]);

  if (!product) return <div className="h-screen flex items-center justify-center text-gray-900 dark:text-white">Loading...</div>;

  const handleAddToCart = () => {
    requireAuth(() => {
      addToCart(product, quantity, selectedSize, selectedColor);
      navigate('/cart');
    });
  };

  const handleToggleWishlist = () => {
    requireAuth(() => {
      toggleWishlist(product.id);
    });
  };

  const checkDelivery = () => {
    if (pincode.length === 5 || pincode.length === 6) {
      const date = new Date();
      date.setDate(date.getDate() + 3);
      setDeliveryDate(date.toDateString());
    } else {
      setDeliveryDate(null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setCursorPos({ x, y });
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pb-20">
      {/* Breadcrumbs */}
      <div className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] py-4">
           <nav className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
             <span onClick={() => navigate('/')} className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</span> 
             <span className="mx-2">/</span>
             <span onClick={() => navigate('/shop')} className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Shop</span> 
             <span className="mx-2">/</span>
             <span onClick={() => navigate(`/shop?category=${product.category}`)} className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{product.category}</span>
             <span className="mx-2">/</span>
             <span className="text-gray-900 dark:text-gray-200 truncate max-w-xs">{product.name}</span>
           </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px] py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Image Gallery (55% width on desktop) */}
          <div className="lg:col-span-7 flex flex-col-reverse lg:flex-row gap-6">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible scrollbar-hide py-2 lg:py-0 lg:w-24 flex-shrink-0">
               {product.images.map((img, idx) => (
                 <button 
                   key={idx} 
                   onClick={() => setMainImage(img)}
                   className={`w-20 h-24 lg:w-full lg:h-32 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${mainImage === img ? 'border-indigo-600 dark:border-indigo-500 ring-1 ring-indigo-600' : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'}`}
                 >
                   <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                 </button>
               ))}
            </div>

            {/* Main Image with Zoom */}
            <div 
              className="flex-1 aspect-[3/4] lg:aspect-[4/5] bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden relative cursor-crosshair border border-gray-100 dark:border-gray-800"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
               <img 
                 src={mainImage} 
                 alt={product.name} 
                 className={`w-full h-full object-cover transition-transform duration-200 ${isZoomed ? 'opacity-0' : 'opacity-100'}`}
               />
               {isZoomed && (
                 <div 
                   className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                   style={{
                     backgroundImage: `url(${mainImage})`,
                     backgroundPosition: `${cursorPos.x}% ${cursorPos.y}%`,
                     backgroundSize: '200%',
                   }}
                 />
               )}
               {product.isNew && (
                  <span className="absolute top-4 left-4 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 uppercase tracking-wider rounded-sm">New Arrival</span>
               )}
            </div>
          </div>

          {/* Right Column: Product Details (Sticky) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32 space-y-8">
              
              {/* Header Info */}
              <div>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-3 font-serif leading-tight">{product.name}</h1>
                <div className="flex items-center space-x-4 mb-4">
                   <div className="flex items-center bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded text-green-700 dark:text-green-400 text-sm font-bold">
                     <span className="mr-1">{product.rating.toFixed(1)}</span> <Star className="h-3 w-3 fill-current" />
                   </div>
                   <span className="text-sm text-gray-500 dark:text-gray-400 border-l border-gray-200 dark:border-gray-700 pl-4">{product.reviews} verified reviews</span>
                   <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">In Stock</span>
                </div>
                <div className="flex items-baseline space-x-4">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">${product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                      <span className="text-lg text-orange-500 font-bold">{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span>
                    </>
                  )}
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Inclusive of all taxes</p>
              </div>

              <div className="h-px bg-gray-200 dark:bg-gray-700" />

              {/* Selections */}
              <div className="space-y-6">
                 {/* Color */}
                 <div>
                   <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Select Color</h3>
                   <div className="flex space-x-3">
                     {product.colors.map(color => (
                       <button
                         key={color}
                         onClick={() => setSelectedColor(color)}
                         className={`w-12 h-12 rounded-full border-2 focus:outline-none transition-all ${
                            selectedColor === color ? 'border-indigo-600 ring-2 ring-indigo-200 dark:ring-indigo-900 scale-110' : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                         }`}
                         style={{ backgroundColor: color.toLowerCase() }}
                         title={color}
                       />
                     ))}
                   </div>
                   <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Selected: <span className="font-medium text-gray-900 dark:text-white">{selectedColor}</span></p>
                 </div>

                 {/* Size */}
                 <div>
                   <div className="flex justify-between mb-3">
                     <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Select Size</h3>
                     <button className="text-sm text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Size Chart</button>
                   </div>
                   <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                     {product.sizes.map(size => (
                       <button
                         key={size}
                         onClick={() => setSelectedSize(size)}
                         className={`py-3 text-sm font-bold rounded-lg border transition-all ${
                           selectedSize === size 
                             ? 'border-indigo-600 bg-indigo-600 text-white shadow-md' 
                             : 'border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-300 hover:border-indigo-600 dark:hover:border-indigo-400'
                         }`}
                       >
                         {size}
                       </button>
                     ))}
                   </div>
                 </div>

                 {/* Actions */}
                 <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg h-14 w-full sm:w-32 justify-between px-2">
                       <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-gray-600 dark:text-gray-300 transition-colors">
                         <Minus className="h-4 w-4" />
                       </button>
                       <span className="font-bold text-lg text-gray-900 dark:text-white">{quantity}</span>
                       <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-gray-600 dark:text-gray-300 transition-colors">
                         <Plus className="h-4 w-4" />
                       </button>
                    </div>

                    <button 
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                      className="flex-1 bg-indigo-600 text-white h-14 rounded-lg font-bold text-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    
                    <button 
                      onClick={handleToggleWishlist}
                      className={`h-14 w-14 flex-shrink-0 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${wishlist.includes(product.id) ? 'text-red-500 bg-red-50 dark:bg-red-900/10 border-red-200' : 'text-gray-400 dark:text-gray-500'}`}
                    >
                      <Heart className={`h-6 w-6 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
                    </button>
                 </div>
              </div>

              {/* Additional Info Cards */}
              <div className="grid grid-cols-1 gap-4 pt-6">
                 <div className="flex items-start p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700">
                    <Truck className="h-6 w-6 text-indigo-600 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                       <h4 className="font-bold text-gray-900 dark:text-white">Free Delivery</h4>
                       <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Enter your Pincode to check delivery time.</p>
                       <div className="flex mt-2">
                         <input 
                           type="text" 
                           placeholder="Enter Pincode" 
                           value={pincode}
                           onChange={(e) => setPincode(e.target.value)}
                           className="border-b border-gray-300 dark:border-gray-600 bg-transparent text-sm py-1 focus:outline-none focus:border-indigo-600 w-32"
                         />
                         <button onClick={checkDelivery} className="text-indigo-600 text-sm font-bold ml-2">Check</button>
                       </div>
                       {deliveryDate && <p className="text-green-600 text-sm font-bold mt-2">Get it by {deliveryDate}</p>}
                    </div>
                 </div>
                 
                 <div className="flex items-start p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700">
                    <ShieldCheck className="h-6 w-6 text-indigo-600 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                       <h4 className="font-bold text-gray-900 dark:text-white">100% Original Products</h4>
                       <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Authentic products sourced directly from brands.</p>
                    </div>
                 </div>
              </div>
              
              {/* Description */}
              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                 <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Product Description</h3>
                 <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                   {product.description}
                 </p>
                 <ul className="mt-4 list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                    <li>100% Cotton material</li>
                    <li>Machine wash cold</li>
                    <li>Regular fit</li>
                    <li>Made in India</li>
                 </ul>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};