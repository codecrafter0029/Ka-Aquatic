import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { CategoryPage } from './pages/CategoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutSuccess } from './pages/CheckoutSuccess';
import { MyOrders } from './pages/MyOrders';
import { Login } from './pages/Login';
import { Admin } from './pages/Admin';
import { AdminLogin } from './pages/AdminLogin';
import { ProductDetail } from './pages/ProductDetail';

export const App = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleResetSearch = () => {
    setSearchQuery('');
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <div className="max-w-[1400px] mx-auto p-6 flex flex-col gap-6 min-h-screen">
          {/* Shared Header component */}
          <Header searchQuery={searchQuery} onSearch={handleSearch} />

          {/* Main page router routing */}
          <main className="flex-grow animate-fade-in">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    searchQuery={searchQuery} 
                    onResetSearch={handleResetSearch} 
                    onSearch={handleSearch}
                  />
                } 
              />
              <Route 
                path="/category/:categoryId" 
                element={
                  <CategoryPage 
                    searchQuery={searchQuery} 
                    onResetSearch={handleResetSearch} 
                    onSearch={handleSearch}
                  />
                } 
              />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout-success" element={<CheckoutSuccess />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/product/:productId" element={<ProductDetail />} />
            </Routes>
          </main>

          {/* Clean Footer */}
          <footer className="text-center py-8 text-xs font-semibold text-slate-400 mt-12 border-t border-slate-200/60 flex flex-col md:flex-row justify-between items-center gap-4">
            <span>&copy; {new Date().getFullYear()} Kolathur Aquatic. All rights reserved. Direct delivery from aquatic breeders.</span>
           
          </footer>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
