import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Check, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../components/CategoryNav';
import { api } from '../utils/api';

export const ProductDetail = () => {
  const { productId } = useParams();
  const { addToCart, triggerToast } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeMedia, setActiveMedia] = useState({ type: 'image', url: '' });

  // Fetch product detail on mount/id change
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError('');
        
        // Find product by id from api
        const data = await api.getProducts();
        const found = data.find(p => p.id === productId);
        
        if (found) {
          setProduct(found);
          setActiveMedia({ type: 'image', url: found.image });
        } else {
          setError('Product not found in our catalog.');
        }
      } catch (err) {
        console.error(err);
        setError('Error connecting to server. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#5B60F5]" />
        <span className="text-sm font-semibold text-slate-400 animate-pulse">Loading product details...</span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-md mx-auto text-center py-20 flex flex-col items-center gap-4">
        <h3 className="text-lg font-bold text-slate-800">{error || 'Something went wrong.'}</h3>
        <Link to="/" className="bg-[#5B60F5] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#484cc7] transition-all shadow-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  const catInfo = CATEGORIES.find(c => c.id === product.category);
  const categoryLabel = catInfo ? catInfo.label : product.category;

  // Strikethrough MRP calculation (approx 25% markup)
  const originalMRP = product.price * 1.25;

  // Star elements generator
  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= floorRating ? 'text-[#5B60F5] fill-[#5B60F5]' : 'text-slate-200 fill-slate-200'
          }`}
        />
      );
    }
    return stars;
  };

  // Bullet points customization depending on category
  const getAboutBullets = (category) => {
    switch (category) {
      case 'fish':
        return [
          'High-quality breeder fish sourced direct from regional farms',
          'Fully quarantined and checked for health parameters before dispatch',
          'Vibrant colors, active swimming patterns, and disease-free guarantee',
          'Shipped in specialized double-bagged breathing oxygen packs for safety'
        ];
      case 'accessories':
      case 'filter':
        return [
          'Heavy-duty build materials designed for prolonged underwater use',
          'Highly efficient design for lower power consumption',
          'Low-maintenance with standard breeder local replacement support',
          'Fully certified and insulation tested for safe aquatic environments'
        ];
      case 'foods':
        return [
          'Rich high-protein formula for natural growth and color enhancing',
          'Sourced from organic premium biological products',
          'Doesn’t cloud or contaminate aquarium water quality',
          'Packed with essential vitamins and minerals for immunity support'
        ];
      default:
        return [
          'Premium build quality tested under aquaculture environment standards',
          'Non-toxic and chemically inert materials safe for all fish',
          'Enhances aesthetic layout value and creates natural biological hideouts',
          'Durable packaging to prevent damage during transit'
        ];
    }
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/cart');
  };

  // Prepare gallery items
  const mediaGallery = [];
  if (product.image) mediaGallery.push({ type: 'image', url: product.image, key: 'img1' });
  if (product.image2) mediaGallery.push({ type: 'image', url: product.image2, key: 'img2' });
  if (product.image3) mediaGallery.push({ type: 'image', url: product.image3, key: 'img3' });
  if (product.video) mediaGallery.push({ type: 'video', url: product.video, key: 'vid' });

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto py-4 px-2 animate-fade-in">
      
      {/* Breadcrumb section */}
      <nav className="text-xs font-bold text-slate-400 flex items-center gap-2 select-none">
        <Link to="/" className="hover:text-slate-600 transition-colors">Home</Link>
        <span>/</span>
        <span className="hover:text-slate-600 cursor-pointer">Products</span>
        <span>/</span>
        <Link to={`/category/${product.category}`} className="hover:text-slate-600 transition-colors capitalize">
          {categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[#5B60F5]">{product.name}</span>
      </nav>

      {/* Main product card grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start bg-white rounded-[30px] border border-slate-100 p-6 md:p-8 shadow-[0_8px_24px_rgba(58, 12, 163,0.02)]">
        
        {/* Left Side: Images */}
        <div className="col-span-1 md:col-span-6 flex gap-4">
          
          {/* Stack of thumbnails */}
          <div className="flex flex-col gap-3">
            {mediaGallery.map((media) => (
              <button
                key={media.key}
                onClick={() => setActiveMedia(media)}
                className={`w-16 h-16 rounded-xl border overflow-hidden flex items-center justify-center p-1 bg-slate-50 transition-all cursor-pointer hover:border-[#5B60F5] active:scale-95 ${
                  activeMedia.url === media.url ? 'border-[#5B60F5] shadow-sm' : 'border-slate-200'
                }`}
              >
                {media.type === 'image' ? (
                  <img src={media.url} alt={product.name} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <div className="w-full h-full relative rounded-lg overflow-hidden bg-slate-900 flex items-center justify-center">
                    <video src={media.url} className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center text-slate-800 text-[10px] font-bold shadow-sm">
                        ▶
                      </div>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Large Main Display */}
          <div className="flex-grow aspect-square max-h-[400px] border border-slate-200 bg-slate-50/50 rounded-2xl flex items-center justify-center p-4 overflow-hidden relative group">
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-[#5B60F5] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg tracking-wider shadow-sm z-10">
                New
              </span>
            )}
            
            {activeMedia.type === 'image' ? (
              <img
                src={activeMedia.url || product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <video
                src={activeMedia.url}
                className="w-full h-full object-contain rounded-xl"
                controls
                autoPlay
                muted
                loop
              />
            )}
          </div>

        </div>

        {/* Right Side: Product details */}
        <div className="col-span-1 md:col-span-6 flex flex-col gap-6">
          
          {/* Header information */}
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 leading-snug">
              {product.name}
            </h1>
            
            {/* Rating */}
            <div className="flex items-center gap-1.5 mt-1 select-none">
              <div className="flex items-center">
                {renderStars(product.rating)}
              </div>
              <span className="text-xs font-bold text-slate-400 mt-0.5">
                ({Math.floor(product.rating * 2) - 3}) {/* Dummy review counts */}
              </span>
            </div>
          </div>

          {/* Pricing area */}
          <div className="flex flex-col gap-1 bg-slate-50/50 border border-slate-100 rounded-2xl p-4 md:p-5 select-none">
            <span className="text-xs font-bold text-slate-400 line-through">
              MRP: ₹{originalMRP.toFixed(2)}
            </span>
            <span className="text-2xl font-black text-slate-800 flex items-center gap-1">
              MRP: <span className="text-[#5B60F5]">₹{product.price.toFixed(2)}</span>
            </span>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-0.5">
              (inclusive of all taxes)
            </span>
          </div>

          {/* Description & Bullet Highlights */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-extrabold text-slate-800">About Product</h4>
            {product.description ? (
              <p className="text-xs font-semibold text-slate-500 leading-relaxed whitespace-pre-line bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">
                {product.description}
              </p>
            ) : null}
            
            <div className="flex flex-col gap-2">
              <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider select-none">Product Highlights</h5>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs font-semibold text-slate-500 leading-relaxed">
                {getAboutBullets(product.category).map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
                <li>Safe and eco-friendly packing support</li>
              </ul>
            </div>
          </div>

          {/* Buttons Area */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <button
              onClick={() => addToCart(product)}
              className="py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer border-none transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-99 shadow-sm"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="py-3.5 rounded-xl bg-[#5B60F5] hover:bg-[#484cc7] text-white font-bold text-sm cursor-pointer border-none transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-99 shadow-md"
            >
              <span>Buy now</span>
            </button>
          </div>

          {/* Guarantee statement */}
          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl text-slate-400 text-xs font-bold border border-slate-100">
            <ShieldCheck className="w-5 h-5 text-[#5B60F5] shrink-0" />
            <p className="leading-normal">
              100% Customer Satisfaction. Hand-selected premium breeding lines with secure packaging.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
