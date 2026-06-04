import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingCart, X, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Header = ({ searchQuery = '', onSearch }) => {
  const { cartItemCount, user, logoutUser } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    const val = e.target.value;
    if (onSearch) {
      onSearch(val);
    }
  };

  const clearSearch = () => {
    if (onSearch) {
      onSearch('');
    }
  };

  return (
    <header className="bg-white rounded-[30px] px-6 md:px-10 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_8px_24px_rgba(58, 12, 163,0.06)] hover:shadow-[0_16px_40px_rgba(58, 12, 163,0.10)] border border-[#3a0ca3]/5 transition-all duration-300">
      {/* Logo */}
      <Link to="/" className="flex items-center select-none" onClick={clearSearch}>
        <div className="px-5 py-2.5 bg-gradient-to-r from-[#3a0ca3] to-[#5b1cf0] rounded-2xl shadow-[0_4px_15px_rgba(58, 12, 163,0.25)] hover:shadow-[0_8px_25px_rgba(58, 12, 163,0.4)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-300 flex items-center justify-center border border-white/10">
          <span className="text-lg md:text-xl font-black text-white tracking-[1px] uppercase">
            Kolathur Aquatic
          </span>
        </div>
      </Link>

      {/* Search Input */}
      <div className="w-full md:flex-1 md:max-w-[600px] md:mx-10 relative">
        <input
          type="text"
          placeholder="Search premium fish, accessories, foods..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full pl-[54px] pr-12 py-3 rounded-full border-2 border-transparent bg-[#F0EAFF] text-slate-800 font-semibold text-base outline-none transition-all duration-300 placeholder:text-[#3a0ca3]/60 focus:bg-white focus:border-[#3a0ca3] focus:shadow-[0_0_0_4px_rgba(58, 12, 163,0.15)]"
        />
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#3a0ca3] w-5 h-5 pointer-events-none transition-transform duration-200" />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#3a0ca3] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4 md:gap-6 relative">
        <Link
          to="/my-orders"
          className="flex items-center gap-2 bg-transparent text-[#3a0ca3] font-bold text-sm px-3 py-2 rounded-xl transition-all duration-200 hover:bg-[#F0EAFF] hover:-translate-y-[1px] active:translate-y-0"
        >
          <Package className="w-5 h-5" />
          <span className="hidden sm:inline">My Orders</span>
        </Link>

        <div className="w-[1px] h-8 bg-slate-200"></div>

        {user ? (
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 bg-transparent text-[#3a0ca3] font-bold text-sm px-3 py-2 rounded-xl transition-all duration-200 hover:bg-[#F0EAFF] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer border-none"
            >
              <User className="w-5 h-5" />
              <span>Hi, {user.name}!</span>
            </button>
            {isMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-50 animate-fade-in">
                  {user && user.email && user.email.toLowerCase().includes('admin') && (
                    <Link
                      to="/admin"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm font-bold text-[#3a0ca3] hover:bg-[#F0EAFF] transition-colors"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    to="/my-orders"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F0EAFF] hover:text-[#3a0ca3] transition-colors"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={() => {
                      logoutUser();
                      setIsMenuOpen(false);
                      navigate('/');
                    }}
                    className="w-full text-left block px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors border-none cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-2 bg-transparent text-[#3a0ca3] font-bold text-sm px-3 py-2 rounded-xl transition-all duration-200 hover:bg-[#F0EAFF] hover:-translate-y-[1px] active:translate-y-0"
          >
            <User className="w-5 h-5" />
            <span>Sign Up/Sign In</span>
          </Link>
        )}

        <div className="w-[1px] h-8 bg-slate-200"></div>

        <Link
          to="/cart"
          className="flex items-center gap-2 bg-transparent text-[#3a0ca3] font-bold text-sm px-3 py-2 rounded-xl relative transition-all duration-200 hover:bg-[#F0EAFF] hover:-translate-y-[1px] active:translate-y-0"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#3a0ca3] text-white text-[11px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm animate-pulse">
              {cartItemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};
export default Header;
