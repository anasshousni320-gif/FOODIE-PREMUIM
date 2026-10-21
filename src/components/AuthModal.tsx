import React, { useState } from 'react';
import { X, Lock, Mail, User, Check, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string) => void;
  currentUser?: string;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  currentUser,
  onLogout,
}) => {
  if (!isOpen) return null;

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState(currentUser || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || 'Foodie Gourmet';
    onLoginSuccess(finalName);
    onClose();
  };

  const handleQuickDemo = () => {
    onLoginSuccess('Anass Housni');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 bg-[#102B18] text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#C6F45B] uppercase">
              FOODIE ACCOUNT
            </span>
            <h2 className="text-xl font-black font-['Outfit',sans-serif]">
              {currentUser ? 'Your Profile' : isRegister ? 'Create an Account' : 'Welcome Back'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {currentUser ? (
          <div className="p-6 space-y-5 text-center">
            <div className="w-16 h-16 rounded-full bg-[#102B18] text-[#C6F45B] flex items-center justify-center mx-auto text-2xl font-black">
              {currentUser.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">{currentUser}</h3>
              <p className="text-xs text-gray-500">FOODIE Gold Member • 12 Orders</p>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={onLogout}
                className="w-full py-2.5 rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
              >
                Sign Out
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-full bg-[#193D25] text-white text-xs font-bold hover:bg-[#102B18] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {isRegister && (
              <div>
                <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anass Housni"
                    className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#193D25] hover:bg-[#102B18] text-[#C6F45B] text-xs font-extrabold shadow-md transition-all cursor-pointer mt-2"
            >
              {isRegister ? 'Sign Up' : 'Sign In'}
            </button>

            <div className="relative py-2 text-center">
              <span className="text-[11px] text-gray-400 bg-white px-2">or</span>
              <div className="absolute inset-0 flex items-center -z-10">
                <div className="w-full border-t border-gray-100" />
              </div>
            </div>

            {/* Quick Demo Login */}
            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full py-2.5 rounded-full border border-gray-200 hover:border-gray-400 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
            >
              ⚡ Quick Demo 1-Click Login
            </button>

            <p className="text-center text-xs text-gray-500 pt-2">
              {isRegister ? 'Already have an account? ' : "Don't have an account? "}
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="text-[#102B18] font-bold hover:underline cursor-pointer"
              >
                {isRegister ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
