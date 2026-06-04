import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, XCircle, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartItemCount, placeOrder, user, triggerToast } = useCart();
  const navigate = useNavigate();

  // Address editing states
  const [address, setAddress] = useState(() => {
    return localStorage.getItem('delivery_address') || 'No address found';
  });
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [tempAddress, setTempAddress] = useState('');

  // Payment Method state
  const [paymentMethod, setPaymentMethod] = useState('Cash On Delivery');

  const handleCheckout = async () => {
    if (!user) {
      triggerToast('Please sign in or sign up to complete your checkout.');
      navigate('/login');
      return;
    }
    
    if (address === 'No address found' || !address.trim()) {
      triggerToast('Please provide a delivery address before placing order.');
      setIsEditingAddress(true);
      return;
    }

    const order = await placeOrder();
    if (order) {
      navigate('/checkout-success');
    }
  };

  const shippingFee = cartTotal > 50 ? 0 : 5.99;
  const taxRate = 0.02; // 2% tax matching screenshot
  const taxAmount = cartTotal * taxRate;
  const grandTotal = cartTotal + shippingFee + taxAmount;

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto py-4 px-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Cart List */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-3xl font-extrabold text-slate-800">Shopping Cart</h1>
            <span className="text-sm font-bold text-slate-400">{cartItemCount} Items</span>
          </div>

          {cart.length > 0 ? (
            <div className="flex flex-col gap-2">
              
              {/* Header row */}
              <div className="hidden md:grid grid-cols-12 border-b border-slate-200 pb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <div className="col-span-7">Product Details</div>
                <div className="col-span-3 text-center">Subtotal</div>
                <div className="col-span-2 text-center">Action</div>
              </div>

              {/* Items Rows */}
              <div className="flex flex-col">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-6 border-b border-slate-100 last:border-b-0 hover:bg-[#F0EAFF]/5 transition-colors rounded-xl px-2"
                  >
                    {/* Column 1: Image, Details & Qty */}
                    <div className="col-span-1 md:col-span-7 flex items-center gap-4">
                      {/* Image container styled as a rounded grey box */}
                      <div className="w-24 h-24 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-center p-2 shrink-0 overflow-hidden shadow-sm">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                        ) : (
                          <ShoppingCart className="text-slate-300 w-10 h-10" />
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-1">
                        <h4 className="font-bold text-slate-800 text-sm md:text-base leading-snug">
                          {item.name}
                        </h4>
                        <span className="text-xs text-slate-400 font-semibold">
                          Size: {item.category === 'fish' ? 'Medium' : 'Standard'}
                        </span>
                        
                        {/* Qty Dropdown matching screenshot */}
                        <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-slate-400">
                          <span>Qty:</span>
                          <select
                            value={item.quantity}
                            onChange={(e) => {
                              const newQty = parseInt(e.target.value);
                              updateQuantity(item.id, newQty - item.quantity);
                            }}
                            className="bg-white border border-slate-200 rounded px-2 py-0.5 outline-none font-bold text-slate-600 focus:border-[#5B60F5] transition-all cursor-pointer shadow-sm text-xs"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                              <option key={n} value={n}>{n}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Subtotal Price */}
                    <div className="col-span-1 md:col-span-3 text-left md:text-center">
                      <span className="md:hidden text-[10px] text-slate-400 font-extrabold block uppercase tracking-wider mb-0.5">
                        Subtotal
                      </span>
                      <span className="font-extrabold text-slate-700 text-base">
                        ₹{((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                      </span>
                    </div>

                    {/* Column 3: Remove Close Button */}
                    <div className="col-span-1 md:col-span-2 text-right md:text-center">
                      <span className="md:hidden text-[10px] text-slate-400 font-extrabold block uppercase tracking-wider mb-1.5">
                        Action
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-all cursor-pointer border-none active:scale-95"
                        title="Remove item"
                      >
                        <XCircle className="w-6 h-6 stroke-[1.5]" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* Continue Shopping Link at the bottom left */}
              <div className="pt-6">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-[#5B60F5] font-bold text-sm hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </Link>
              </div>

            </div>
          ) : (
            <div className="bg-white border border-slate-100 rounded-[24px] shadow-[0_4px_16px_rgba(58, 12, 163,0.02)] text-center py-16 flex flex-col items-center gap-4">
              <ShoppingCart className="w-16 h-16 text-slate-300 stroke-[1.5]" />
              <h3 className="text-lg font-bold text-slate-800">Your cart is empty</h3>
              <p className="text-sm text-slate-400 max-w-xs">
                Before proceeding to checkout, you must add some premium breeder fish or hardware to your cart.
              </p>
              <Link
                to="/"
                className="mt-2 bg-[#5B60F5] text-white font-bold text-sm px-6 py-3 rounded-full hover:bg-[#484cc7] transition-all inline-block shadow-sm"
              >
                Start Shopping
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary Card */}
        {cart.length > 0 && (
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.02)] border border-slate-200/80 p-6 flex flex-col gap-5">
              
              <h3 className="text-lg font-extrabold text-slate-800">Order Summary</h3>
              <div className="border-t border-slate-100"></div>

              {/* Delivery Address Section */}
              <div className="flex flex-col gap-1 border-b border-slate-100 pb-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Delivery Address
                  </span>
                  {!isEditingAddress && (
                    <button
                      onClick={() => {
                        setTempAddress(address === 'No address found' ? '' : address);
                        setIsEditingAddress(true);
                      }}
                      className="text-xs font-bold text-[#5B60F5] hover:underline bg-transparent border-none cursor-pointer"
                    >
                      Change
                    </button>
                  )}
                </div>
                
                {isEditingAddress ? (
                  <div className="flex flex-col gap-2 mt-2">
                    <input
                      type="text"
                      value={tempAddress}
                      onChange={(e) => setTempAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-[#5B60F5] focus:ring-2 focus:ring-[#5B60F5]/10 transition-all"
                      placeholder="Enter delivery address..."
                      autoFocus
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setIsEditingAddress(false)}
                        className="px-2.5 py-1 rounded bg-slate-100 text-slate-500 text-[10px] font-bold cursor-pointer border-none"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          const newAddr = tempAddress.trim() || 'No address found';
                          setAddress(newAddr);
                          localStorage.setItem('delivery_address', newAddr);
                          setIsEditingAddress(false);
                        }}
                        className="px-2.5 py-1 rounded bg-[#5B60F5] text-white text-[10px] font-bold cursor-pointer border-none"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-slate-500 mt-1">
                    {address}
                  </span>
                )}
              </div>

              {/* Payment Method Section */}
              <div className="flex flex-col gap-1 border-b border-slate-100 pb-4">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">
                  Payment Method
                </span>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:border-[#5B60F5] focus:ring-2 focus:ring-[#5B60F5]/10 cursor-pointer transition-all"
                >
                  <option value="Cash On Delivery">Cash On Delivery</option>
                  <option value="Online Payment">Online Payment (UPI/Card)</option>
                  <option value="Net Banking">Net Banking</option>
                </select>
              </div>

              {/* Price Details */}
              <div className="flex flex-col gap-3.5 border-b border-slate-100 pb-4 text-sm font-semibold text-slate-500">
                <div className="flex justify-between">
                  <span>Price</span>
                  <span className="text-slate-800">₹{(cartTotal || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping Fee</span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-500 font-bold text-xs uppercase bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                      Free
                    </span>
                  ) : (
                    <span className="text-slate-800">₹{(shippingFee || 0).toFixed(2)}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>Tax (2%)</span>
                  <span className="text-slate-800">₹{(taxAmount || 0).toFixed(2)}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between font-extrabold text-lg text-slate-800 pt-1">
                <span>Total Amount:</span>
                <span>₹{(grandTotal || 0).toFixed(2)}</span>
              </div>

              {/* Place Order Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-[#5B60F5] text-white font-bold text-base py-4 rounded-xl shadow-md hover:bg-[#484cc7] hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border-none hover:scale-[1.01] active:scale-99"
              >
                <span>Place Order</span>
              </button>

              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl text-slate-400 text-xs font-bold border border-slate-100 mt-2">
                <ShieldCheck className="w-6 h-6 text-[#5B60F5] shrink-0" />
                <p className="leading-normal">
                  Secured Transaction. Fast doorstep delivery straight from Breeder Farms.
                </p>
              </div>

            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default CartPage;
