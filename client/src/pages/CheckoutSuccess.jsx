import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Home, ClipboardList } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CheckoutSuccess = () => {
  const { latestOrder } = useCart();

  // Fallback metadata if page is loaded directly without an order
  const displayId = latestOrder ? latestOrder.id : `KA-${Math.floor(100000 + Math.random() * 900000)}`;
  const displayTotal = latestOrder ? latestOrder.total : 0.00;

  return (
    <div className="max-w-md mx-auto my-8 bg-white rounded-[30px] shadow-[0_8px_24px_rgba(58, 12, 163,0.06)] border border-slate-100 p-8 md:p-10 text-center flex flex-col items-center gap-6 animate-fade-in">
      <div className="w-20 h-20 bg-[#F0EAFF] rounded-full flex items-center justify-center text-[#3a0ca3]">
        <CheckCircle className="w-12 h-12 stroke-[2.5]" />
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold text-slate-800">Order Placed Successfully!</h2>
        <p className="text-sm font-semibold text-slate-400 leading-relaxed">
          Thank you for shopping with Kolathur Aquatic. Your order has been registered and is being prepared by our aquacultural specialists.
        </p>
      </div>

      {/* Details Box */}
      <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left flex flex-col gap-3.5 text-sm font-semibold text-slate-500">
        <div className="flex justify-between">
          <span>Order Reference</span>
          <span className="text-slate-800 font-bold">{displayId}</span>
        </div>
        {displayTotal > 0 && (
          <div className="flex justify-between">
            <span>Total Paid</span>
            <span className="text-slate-800 font-bold">${displayTotal.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Estimated Delivery</span>
          <span className="text-slate-800">2-3 Business Days</span>
        </div>
        <div className="flex justify-between">
          <span>Status</span>
          <span className="text-emerald-500 font-extrabold">Processing</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full pt-2">
        <Link
          to="/my-orders"
          className="flex-1 bg-[#F0EAFF] text-[#3a0ca3] font-bold text-sm py-3.5 rounded-full hover:bg-[#3a0ca3] hover:text-white transition-all duration-200 flex items-center justify-center gap-2 border-none cursor-pointer"
        >
          <ClipboardList className="w-4 h-4" />
          <span>View My Orders</span>
        </Link>
        <Link
          to="/"
          className="flex-1 bg-[#3a0ca3] text-white font-bold text-sm py-3.5 rounded-full hover:bg-[#2c087d] transition-all duration-200 flex items-center justify-center gap-2 border-none cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Homepage</span>
        </Link>
      </div>
    </div>
  );
};
export default CheckoutSuccess;
