import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Star, Truck, ShieldCheck, Heart, Share2, Plus, Minus } from 'lucide-react';
import { Product } from '../types';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist } = useApp();
  const [product, setProduct] = useState<Product | null>(null);
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null);

  useEffect(() => {
    const found = products.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setMainImage(found.image);
      setSelectedSize(found.sizes[0]);
      setSelectedColor(found.colors[0]);
    }
  }, [id, products]);

  if (!product) return <div className="h-96 flex items-center justify-center">Loading...</div>;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    // Simple toast could go here
    navigate('/cart');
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-8">
        <span onClick={() => navigate('/')} className="cursor-pointer hover:text-indigo-600">Home</span> / 
        <span onClick={() => navigate('/shop')} className="cursor-pointer hover:text-indigo-600 mx-1">Shop</span> / 
        <span className="text-gray-900 mx-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-gray-100 relative group cursor-zoom-in">
             <img 
               src={mainImage} 
               alt={product.name} 
               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 origin-center"
             />
          </div>
          <div className="grid grid-cols-4 gap-4">
             {product.images.map((img, idx) => (
               <button 
                 key={idx} 
                 onClick={() => setMainImage(img)}
                 className={`aspect-square rounded-md overflow-hidden border-2 ${mainImage === img ? 'border-indigo-600' : 'border-transparent'}`}
               >
                 <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
               </button>
             ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
          <div className="flex items-center space-x-2 mb-4">
             <div className="flex text-yellow-400">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
               ))}
             </div>
             <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
          </div>

          <div className="flex items-baseline space-x-4 mb-6">
            <span className="text-3xl font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
            )}
            {product.originalPrice && (
              <span className="text-green-600 font-medium">{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span>
            )}
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-6 border-t border-b border-gray-200 py-6 mb-6">
             {/* Color */}
             <div>
               <h3 className="text-sm font-medium text-gray-900 mb-2">Color</h3>
               <div className="flex space-x-2">
                 {product.colors.map(color => (
                   <button
                     key={color}
                     onClick={() => setSelectedColor(color)}
                     className={`w-10 h-10 rounded-full border-2 focus:outline-none ${
                        selectedColor === color ? 'border-indigo-600 ring-2 ring-indigo-200' : 'border-gray-200'
                     }`}
                     style={{ backgroundColor: color.toLowerCase() }}
                     title={color}
                   />
                 ))}
               </div>
             </div>

             {/* Size */}
             <div>
               <div className="flex justify-between mb-2">
                 <h3 className="text-sm font-medium text-gray-900">Size</h3>
                 <button className="text-sm text-indigo-600 hover:underline">Size Guide</button>
               </div>
               <div className="grid grid-cols-6 gap-2">
                 {product.sizes.map(size => (
                   <button
                     key={size}
                     onClick={() => setSelectedSize(size)}
                     className={`py-2 text-sm font-medium rounded-md border ${
                       selectedSize === size 
                         ? 'border-indigo-600 bg-indigo-50 text-indigo-600' 
                         : 'border-gray-200 text-gray-900 hover:border-gray-300'
                     }`}
                   >
                     {size}
                   </button>
                 ))}
               </div>
             </div>

             {/* Quantity */}
             <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-900">Quantity</span>
                <div className="flex items-center border border-gray-300 rounded-md">
                   <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-100">
                     <Minus className="h-4 w-4" />
                   </button>
                   <span className="w-8 text-center">{quantity}</span>
                   <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-100">
                     <Plus className="h-4 w-4" />
                   </button>
                </div>
             </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-4 mb-8">
            <button 
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button 
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors ${wishlist.includes(product.id) ? 'text-red-500 border-red-200 bg-red-50' : 'text-gray-400'}`}
            >
              <Heart className={`h-6 w-6 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 mb-8">
            <div className="flex items-center"><Truck className="h-5 w-5 mr-2 text-gray-400" /> Free Shipping over $100</div>
            <div className="flex items-center"><ShieldCheck className="h-5 w-5 mr-2 text-gray-400" /> 2 Year Warranty</div>
          </div>

          {/* Pincode */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Check Delivery Availability</h4>
            <div className="flex gap-2">
               <input 
                 type="text" 
                 placeholder="Enter Pincode" 
                 value={pincode}
                 onChange={(e) => setPincode(e.target.value)}
                 className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
               />
               <button onClick={checkDelivery} className="text-indigo-600 font-medium text-sm hover:underline">Check</button>
            </div>
            {deliveryDate && (
              <p className="text-green-600 text-sm mt-2">Estimated delivery by {deliveryDate}</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};