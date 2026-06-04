import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); // Auth State: null or { name, email, id }
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [latestOrder, setLatestOrder] = useState(null);

  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const fetchProducts = async () => {
    try {
      setIsLoadingProducts(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchOrders = async () => {
    try {
      const userOrders = await api.getOrders();
      setOrders(userOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  // Check authentication status and load orders on mount
  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await api.getMe();
          setUser(userData);
          // fetch orders for this user
          await fetchOrders();
        } catch (error) {
          console.error('Auth verification failed:', error);
          localStorage.removeItem('token');
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsAuthLoading(false);
    };
    checkLoggedIn();
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    triggerToast(`Added ${product.name} to cart!`);
  };

  const updateQuantity = (itemId, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + amount;
            return newQty > 0 ? { ...item, quantity: newQty } : item;
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    triggerToast('Item removed from cart');
  };

  const clearCart = () => {
    setCart([]);
  };

  const loginUser = async (token, userData) => {
    localStorage.setItem('token', token);
    setUser(userData);
    setIsAuthLoading(false);
    triggerToast(`Welcome back, ${userData.name}!`);
    try {
      const userOrders = await api.getOrders();
      setOrders(userOrders);
    } catch (e) {
      console.error('Error fetching orders on login:', e);
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthLoading(false);
    setOrders([]);
    triggerToast('Signed out successfully');
  };

  const placeOrder = async () => {
    if (cart.length === 0) return null;
    
    if (!user) {
      triggerToast('Please sign in or sign up to complete your checkout.');
      return null;
    }

    try {
      const shippingFee = cartTotal > 50 ? 0 : 5.99;
      const orderTotal = Number((cartTotal + shippingFee).toFixed(2));
      const orderItems = cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }));

      const newOrder = await api.placeOrder(orderItems, orderTotal);
      setOrders((prev) => [newOrder, ...prev]);
      setLatestOrder(newOrder);
      clearCart();
      return newOrder;
    } catch (error) {
      console.error('Place order failed:', error);
      triggerToast('Failed to place order. Please try again.');
      return null;
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartItemCount,
        products,
        isLoadingProducts,
        orders,
        placeOrder,
        latestOrder,
        user,
        isAuthLoading,
        loginUser,
        logoutUser,
        toast,
        triggerToast,
        refreshProducts: fetchProducts,
        refreshOrders: fetchOrders,
      }}
    >
      {children}
      {toast.show && (
        <div className="fixed bottom-6 left-6 bg-slate-900 text-white px-6 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 z-[9999] text-sm font-semibold animate-fade-in">
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#3a0ca3] text-white text-xs">
            ✓
          </div>
          {toast.message}
        </div>
      )}
    </CartContext.Provider>
  );
};

