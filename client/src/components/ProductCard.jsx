import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from './CategoryNav';

export const ProductCard = ({ product, onSearch }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  // Find the icon matching the product category
  const catInfo = CATEGORIES.find((c) => c.id === product.category);
  const IconComponent = catInfo ? catInfo.icon : null;
  
  // Use the specific product video with a local fallback
  const hoverVideo = product.video || '/preview.mp4';

  return (
    <article className="bg-white rounded-[20px] overflow-hidden shadow-[0_2px_8px_rgba(58, 12, 163,0.02)] hover:shadow-[0_16px_40px_rgba(58, 12, 163,0.08)] border border-slate-100 hover:border-[#3a0ca3]/15 transition-all duration-300 flex flex-col group">
      {/* Visual Header wrapper Link */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden h-48 select-none">
        <div 
          className="w-full h-full bg-[#F0EAFF] flex items-center justify-center relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {product.isNew && (
            <span className="absolute top-4 left-4 bg-[#3a0ca3] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg tracking-wider z-30 shadow-sm">
              New
            </span>
          )}
        
        {/* Product Image or Vector Fallback */}
        <div className="w-full h-full flex items-center justify-center text-[#3a0ca3] z-10">
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
          ) : (
            <div className="opacity-80 group-hover:scale-115 group-hover:rotate-6 transition-all duration-500 ease-out">
              {IconComponent ? <IconComponent /> : null}
            </div>
          )}
        </div>

        {/* Hover Video Overlay */}
        {isHovered && (
          <video
            src={hoverVideo}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-20 animate-fade-in transition-opacity duration-300"
          />
        )}

          <div className="absolute inset-0 bg-[#3a0ca3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"></div>
        </div>
      </Link>

      {/* Info Section */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-[11px] font-extrabold text-[#3a0ca3] uppercase tracking-wider mb-1">
          {catInfo?.label || 'General'}
        </span>
        
        <Link to={`/product/${product.id}`} className="hover:underline">
          <h3 className="text-base font-bold text-slate-800 line-clamp-2 leading-snug mb-2 group-hover:text-[#3a0ca3] transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center text-amber-400">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="text-xs font-bold text-slate-500">{product.rating}</span>
        </div>

        {/* Tags */}
        /* {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {product.tags.map((tag) => (
              <button
                key={tag}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (onSearch) onSearch(tag);
                }}
                className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-50 text-slate-500 border border-slate-100 hover:bg-[#F0EAFF] hover:text-[#3a0ca3] hover:border-[#3a0ca3]/10 transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                #{tag}
              </button>
            ))}
          </div>
        )} */

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
          <span className="text-lg font-extrabold text-slate-900">
            ₹{product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="w-10 h-10 rounded-xl bg-[#F0EAFF] text-[#3a0ca3] flex items-center justify-center hover:bg-[#3a0ca3] hover:text-white transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
            title="Add to Cart"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </article>
  );
};
export default ProductCard;
