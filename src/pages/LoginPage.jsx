import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Compass, Mail, Lock, LogIn, ArrowRight, User } from 'lucide-react';

export const LoginPage = () => {
  const { loginUser, registerUser, isGoalSet, darkMode } = useApp();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('shashank@gmail.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSignUp && !name) {
      setError('Please provide a name/username.');
      return;
    }
    if (!email || !password) {
      setError('Please fill in all credentials.');
      return;
    }
    
    setError('');
    setLoading(true);

    try {
      let isSet;
      if (isSignUp) {
        isSet = await registerUser(name, email, password);
      } else {
        isSet = await loginUser(email, password);
      }
      setLoading(false);
      if (!isSet) {
        navigate('/goal-setup');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || 'Authentication failed. Please check database connection.');
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const isSet = await loginUser('guest-learner@learnova.ai', 'guestpass');
      setLoading(false);
      if (!isSet) {
        navigate('/goal-setup');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
      setError('Guest access failed to verify.');
      setLoading(false);
    }
  };

  return (
    <div className={`relative min-h-[calc(100vh-73px)] overflow-hidden font-sans flex items-center justify-center px-4 py-12 transition-colors ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#fbfbfa] text-slate-800'}`}>
      {/* Glow decorations */}
      <div className={`absolute top-[20%] left-[25%] w-[40%] h-[40%] rounded-full blur-[100px] transition-opacity ${darkMode ? 'bg-violet-600/10' : 'bg-violet-600/5'}`} />

      <div className={`w-full max-w-md border rounded-2xl p-8 shadow-2xl backdrop-blur-xl z-10 transition-colors ${darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'}`}>
        <div className="flex flex-col items-center mb-8">
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-3 transition-colors ${darkMode ? 'bg-violet-600/10 border-violet-500/30 text-violet-400' : 'bg-violet-55 border-violet-200 text-violet-600'}`}>
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-display">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
          <p className={`text-sm mt-1 text-center ${darkMode ? 'text-slate-400' : 'text-slate-550'}`}>{isSignUp ? 'Sign up to unleash your intelligent AI study companion' : 'Ready to resume your dashboard studies?'}</p>
        </div>

        {error && (
          <div className="mb-4 bg-rose-500/10 border border-rose-500/30 rounded-lg p-3 text-sm text-rose-550 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignUp && (
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Username / Name</label>
              <div className="relative">
                <User className={`absolute left-3 top-3.5 w-4.5 h-4.5 ${darkMode ? 'text-slate-550' : 'text-slate-405'}`} />
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-200 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/55' : 'bg-slate-50 border-slate-250 text-slate-800 focus:border-violet-400 focus:ring-1 focus:ring-violet-455'}`}
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Email Address</label>
            <div className="relative">
              <Mail className={`absolute left-3 top-3.5 w-4.5 h-4.5 ${darkMode ? 'text-slate-550' : 'text-slate-405'}`} />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all ${darkMode ? 'bg-slate-955 border-slate-800 text-slate-200 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/55' : 'bg-slate-50 border-slate-250 text-slate-800 focus:border-violet-400 focus:ring-1 focus:ring-violet-455'}`}
                required
              />
            </div>
          </div>

          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Password</label>
            <div className="relative">
              <Lock className={`absolute left-3 top-3.5 w-4.5 h-4.5 ${darkMode ? 'text-slate-550' : 'text-slate-405'}`} />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all ${darkMode ? 'bg-slate-955 border-slate-800 text-slate-200 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/55' : 'bg-slate-50 border-slate-250 text-slate-800 focus:border-violet-400 focus:ring-1 focus:ring-violet-455'}`}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-violet-655 hover:bg-violet-605 font-bold text-white shadow-lg shadow-violet-500/10 hover:shadow-violet-505/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : (isSignUp ? 'Sign Up' : 'Sign In')}</span>
            <LogIn className="w-4 h-4 text-violet-200" />
          </button>
        </form>

        <div className="relative my-6 text-center">
          <hr className={darkMode ? 'border-slate-800' : 'border-slate-150'} />
          <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 text-[10px] uppercase font-bold tracking-widest leading-none ${darkMode ? 'bg-slate-900 text-slate-500' : 'bg-white text-slate-450'}`}>
            Or Alternate Sign In
          </span>
        </div>

        {/* Quick Options */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button 
            type="button"
            onClick={handleGuestLogin}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${darkMode ? 'border-slate-800 bg-slate-955 hover:bg-slate-900 text-slate-300' : 'border-slate-200 bg-white hover:bg-slate-55 text-slate-600 shadow-sm'}`}
          >
            <ArrowRight className="w-3.5 h-3.5 text-violet-550" />
            <span>Guest Access</span>
          </button>
          
          <button 
            type="button"
            onClick={handleGuestLogin}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${darkMode ? 'border-slate-800 bg-slate-955 hover:bg-slate-900 text-slate-300' : 'border-slate-200 bg-white hover:bg-slate-55 text-slate-600 shadow-sm'}`}
          >
            <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 ${darkMode ? 'text-white' : 'text-slate-800'}`} stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub OAuth</span>
          </button>
        </div>

        {/* Toggle link */}
        <div className="text-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError('');
              setName('');
            }}
            className={`text-sm hover:underline cursor-pointer transition-colors ${darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
          >
            {isSignUp ? (
              <span>Already have an account? <strong className="text-violet-500 font-bold ml-1">Sign In</strong></span>
            ) : (
              <span>Don't have an account? <strong className="text-violet-550 font-bold ml-1">Sign Up</strong></span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
