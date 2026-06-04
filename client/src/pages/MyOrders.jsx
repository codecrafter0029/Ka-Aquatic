import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Calendar, ArrowLeft, ChevronDown, ChevronUp, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api } from '../utils/api';

export const MyOrders = () => {
  const { orders, triggerToast, refreshOrders } = useCart();
  const [expandedOrders, setExpandedOrders] = useState({});

  const toggleExpand = (orderId) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  const handleCancelItem = async (orderId, productId, productName) => {
    if (!window.confirm(`Are you sure you want to cancel "${productName}" from order ${orderId}?`)) {
      return;
    }

    try {
      const res = await api.cancelOrderItem(orderId, productId);
      if (triggerToast) {
        triggerToast(res.message || 'Product cancelled successfully.');
      }
      if (refreshOrders) {
        await refreshOrders();
      }
    } catch (err) {
      console.error(err);
      if (triggerToast) {
        triggerToast(err.message || 'Failed to cancel product.');
      }
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Processing':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Shipped':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Navigation Header */}
      <div className="flex items-center">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#3a0ca3] font-bold text-sm hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Store</span>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="px-2">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 flex items-center gap-3">
            <Package className="text-[#3a0ca3]" />
            <span>My Orders</span>
          </h2>
          <p className="text-sm font-semibold text-slate-400 mt-1">
            Track and view histories of all your simulated purchases.
          </p>
        </div>

        {orders.length > 0 ? (
          <div className="flex flex-col gap-5">
            {orders.map((order) => {
              const isExpanded = !!expandedOrders[order.id];
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-[24px] shadow-[0_2px_12px_rgba(58, 12, 163,0.02)] border border-slate-100 overflow-hidden transition-all duration-200"
                >
                  {/* Order Card Header */}
                  <div
                    onClick={() => toggleExpand(order.id)}
                    className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#F0EAFF] text-[#3a0ca3] flex items-center justify-center shrink-0">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-800 text-base">
                            {order.id}
                          </span>
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getStatusStyle(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mt-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Placed on {order.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0">
                      <div className="text-left md:text-right">
                        <span className="text-xs font-semibold text-slate-400 block">Total Amount</span>
                        <span className="font-extrabold text-slate-800 text-lg">
                          ₹{(order.total || 0).toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center hover:bg-[#F0EAFF] hover:text-[#3a0ca3] transition-all">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Order Details Body */}
                  {isExpanded && (
                    <div className="border-t border-slate-50 bg-slate-50/20 p-6 flex flex-col gap-4">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                        Order Items ({order.items.reduce((sum, item) => sum + item.quantity, 0)})
                      </h4>
                      
                      <div className="flex flex-col gap-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white border border-slate-100 rounded-xl"
                          >
                            <div>
                              <h5 className="font-bold text-slate-800 text-sm">{item.name}</h5>
                              <span className="text-xs font-semibold text-slate-400">
                                ₹{(item.price || 0).toFixed(2)} &times; {item.quantity}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 justify-between sm:justify-end">
                              <span className="font-extrabold text-slate-800 text-sm">
                                ₹{((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                              </span>
                              {order.status === 'Processing' && (
                                <button
                                  onClick={() => handleCancelItem(order.id, item.id, item.name)}
                                  className="text-xs font-bold text-red-500 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 px-3.5 py-1.5 rounded-xl cursor-pointer transition-all duration-200 shadow-sm"
                                  title={`Cancel ${item.name}`}
                                >
                                  Cancel Product
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Timeline status indicator */}
                      <div className="mt-4 bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-4">
                        <Truck className="text-[#3a0ca3] shrink-0" />
                        <div className="text-xs md:text-sm font-semibold text-slate-400 leading-normal">
                          {order.status === 'Processing' && (
                            <p>Your package is being prepared by breeder farm. We'll update when it is dispatched.</p>
                          )}
                          {order.status === 'Shipped' && (
                            <p>Package has left breeder facilities and is in transit via regional distribution networks.</p>
                          )}
                          {order.status === 'Delivered' && (
                            <p className="text-emerald-600 font-bold">Package was successfully delivered and placed in safe custody at address.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-[24px] shadow-[0_2px_8px_rgba(58, 12, 163,0.02)] p-16 text-center border border-slate-100 flex flex-col items-center gap-4">
            <Package className="w-16 h-16 text-slate-300 stroke-[1.5]" />
            <h3 className="text-lg font-bold text-slate-800">No orders placed yet</h3>
            <p className="text-sm text-slate-400 max-w-sm">
              You haven't simulated any purchases yet. Add premium aquatic gear to your cart and checkout to create your first order tracking records!
            </p>
            <Link
              to="/"
              className="mt-2 bg-[#3a0ca3] text-white font-bold text-sm px-6 py-3 rounded-full hover:bg-[#2c087d] transition-all"
            >
              Exotic Aquascaping Shop
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
export default MyOrders;
