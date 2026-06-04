import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api } from '../utils/api';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { loginUser } = useCart();
  const navigate = useNavigate();

  const handleAdminSignIn = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.adminSignin(email, password);
      await loginUser(response.token, response.user);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Invalid admin credentials or unauthorized.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white rounded-[30px] shadow-[0_8px_30px_rgba(58, 12, 163,0.08)] border border-slate-100 overflow-hidden flex flex-col gap-6 p-8 md:p-10 animate-fade-in">
      {/* Return to shop button */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#3a0ca3] font-bold text-xs hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Store</span>
        </Link>
        <Link
          to="/login"
          className="text-xs font-bold text-slate-400 hover:text-slate-600 hover:underline"
        >
          Customer Login
        </Link>
      </div>

      {/* Admin Title Banner */}
      <div className="text-center flex flex-col items-center gap-2 mt-2">
        <div className="w-12 h-12 rounded-full bg-[#3a0ca3]/10 flex items-center justify-center text-[#3a0ca3]">
          <ShieldCheck className="w-6 h-6 stroke-[2]" />
        </div>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">
          Admin Portal Login
        </h2>
        <p className="text-xs font-semibold text-slate-400 max-w-[250px] mx-auto leading-relaxed">
          Access the KA Aquatic catalog management & administrator dashboard.
        </p>
      </div>

      {/* Form Error Display */}
      {error && (
        <div className="bg-red-50 text-red-500 text-xs font-bold px-4 py-3 rounded-xl border border-red-100">
          {error}
        </div>
      )}

      {/* Sign In Form */}
      <form onSubmit={handleAdminSignIn} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
            Admin Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              required
            />
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
            Password
          </label>
          <div className="relative">
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              required
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-50 mt-2"
        >
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            <>
              <span>Authenticate Administrator</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
      
      
    </div>
  );
};

export default AdminLogin;
