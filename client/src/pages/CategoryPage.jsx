import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { CategoryNav, CATEGORIES } from '../components/CategoryNav';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { Info } from 'lucide-react';

const ProductSkeleton = () => (
  <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_2px_8px_rgba(58, 12, 163,0.02)] border border-slate-100 p-5 flex flex-col gap-4 animate-pulse">
    <div className="h-40 bg-slate-100 rounded-xl w-full"></div>
    <div className="h-4 bg-slate-100 rounded w-1/4"></div>
    <div className="h-6 bg-slate-100 rounded w-3/4"></div>
    <div className="h-4 bg-slate-100 rounded w-1/3"></div>
    <div className="flex gap-2">
      <div className="h-5 bg-slate-100 rounded w-12"></div>
      <div className="h-5 bg-slate-100 rounded w-12"></div>
    </div>
    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50">
      <div className="h-6 bg-slate-100 rounded w-16"></div>
      <div className="h-10 bg-slate-100 rounded-xl w-10"></div>
    </div>
  </div>
);

export const CategoryPage = ({ searchQuery, onResetSearch, onSearch }) => {
  const { categoryId } = useParams();
  const { products: PRODUCTS = [], isLoadingProducts } = useCart();

  // Find active category label
  const activeCategoryLabel = useMemo(() => {
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    return cat ? cat.label : 'Category';
  }, [categoryId]);

  // Filter products by category AND search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = product.category === categoryId;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.tags && product.tags.some((tag) => tag.toLowerCase().includes(query)));
      return matchesCategory && matchesSearch;
    });
  }, [categoryId, searchQuery, PRODUCTS]);

  return (
    <div className="flex flex-col gap-6">
      {/* Category navigation bar */}
      <CategoryNav />

      {/* Main product display section */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">
            {searchQuery ? `Search Results in "${activeCategoryLabel}"` : `${activeCategoryLabel} Collection`}
          </h2>
          <span className="text-sm font-semibold text-slate-400">
            {isLoadingProducts ? 'Loading category products...' : `Showing ${filteredProducts.length} items`}
          </span>
        </div>

        {isLoadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onSearch={onSearch} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[20px] shadow-[0_2px_8px_rgba(58, 12, 163,0.02)] p-12 text-center flex flex-col items-center gap-4">
            <Info className="w-16 h-16 text-slate-300 stroke-[1.5]" />
            <h3 className="text-lg font-bold text-slate-800">No products found</h3>
            <p className="text-sm text-slate-400 max-w-sm">
              We couldn't find any products in this category matching your search. Try adjusting your query.
            </p>
            {onResetSearch && searchQuery && (
              <button
                onClick={onResetSearch}
                className="mt-2 bg-[#F0EAFF] text-[#3a0ca3] font-bold text-sm px-6 py-3 rounded-full hover:bg-[#3a0ca3] hover:text-white transition-all duration-200 cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default CategoryPage;

