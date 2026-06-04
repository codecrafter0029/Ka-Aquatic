import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api } from '../utils/api';

export const Login = () => {
  const [activeTab, setActiveTab] = useState('signin'); // 'signin' or 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { loginUser } = useCart();
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.signin(email, password);
      await loginUser(response.token, response.user);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid credentials or connection error.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!acceptTerms) {
      setError('You must accept the Terms and Conditions.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.signup(name, email, password);
      await loginUser(response.token, response.user);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Error occurred during registration.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="max-w-md mx-auto my-8 bg-white rounded-[30px] shadow-[0_8px_24px_rgba(58, 12, 163,0.06)] border border-slate-100 overflow-hidden flex flex-col gap-6 p-8 md:p-10 animate-fade-in">
      {/* Return to shop button */}
      <div className="flex items-center">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#3a0ca3] font-bold text-sm hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Store</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => {
            setActiveTab('signin');
            setError('');
          }}
          className={`flex-1 pb-4 text-center font-bold text-base transition-colors border-b-2 cursor-pointer ${
            activeTab === 'signin'
              ? 'text-[#3a0ca3] border-[#3a0ca3]'
              : 'text-slate-400 border-transparent hover:text-slate-600'
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => {
            setActiveTab('signup');
            setError('');
          }}
          className={`flex-1 pb-4 text-center font-bold text-base transition-colors border-b-2 cursor-pointer ${
            activeTab === 'signup'
              ? 'text-[#3a0ca3] border-[#3a0ca3]'
              : 'text-slate-400 border-transparent hover:text-slate-600'
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* Form Error Display */}
      {error && (
        <div className="bg-red-50 text-red-500 text-xs font-bold px-4 py-3 rounded-xl border border-red-100">
          {error}
        </div>
      )}

      {/* Sign In Form */}
      {activeTab === 'signin' ? (
        <form onSubmit={handleSignIn} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                Password
              </label>
              <button
                type="button"
                onClick={() => alert('Password reset simulation sent!')}
                className="text-xs font-bold text-[#3a0ca3] hover:underline bg-transparent border-none cursor-pointer"
              >
                Forgot?
              </button>
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 accent-[#3a0ca3]"
              />
              <span>Remember me</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#3a0ca3] hover:bg-[#2c087d] text-white font-bold text-sm py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-50"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>Sign In to Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* Sign Up Form */
        <form onSubmit={handleSignUp} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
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
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs font-bold text-slate-500 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#3a0ca3]"
            />
            <span className="leading-relaxed">
              I agree to the{' '}
              <a href="#" className="text-[#3a0ca3] hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-[#3a0ca3] hover:underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#3a0ca3] hover:bg-[#2c087d] text-white font-bold text-sm py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-50"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>Create Free Account</span>
                <Check className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
export default Login;
