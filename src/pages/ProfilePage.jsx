import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Shield, Save, Eye, Bell, Settings, Award } from 'lucide-react';

export const ProfilePage = () => {
  const { user, setUser, activeGoal, darkMode, setDarkMode } = useApp();
  
  // Custom states
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [avatar, setAvatar] = useState(user.avatar);
  const [notifications, setNotifications] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name,
      email,
      avatar
    }));
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2000);
  };

  const avatarsList = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&h=256&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop'
  ];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      
      {saveSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-505/30 rounded-xl text-xs font-semibold text-emerald-600 dark:text-emerald-450 mt-2 text-center animate-pulse">
          Profile Settings saved successfully!
        </div>
      )}

      {/* Grid: Forms & Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
        
        {/* Left Column: Avatar & Quick Info */}
        <div className={`border rounded-2xl p-6 flex flex-col items-center text-center space-y-4 shadow-sm transition-colors ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-205 text-slate-800'}`}>
          <div className="relative group">
            <img 
              src={avatar} 
              alt={name} 
              className="w-24 h-24 rounded-full border-2 border-violet-500 object-cover shadow-lg"
            />
          </div>

          <div>
            <h3 className={`text-base font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{name}</h3>
            <p className={`text-xs font-bold ${darkMode ? 'text-violet-400' : 'text-violet-605'}`}>{user.rank}</p>
          </div>

          <div className={`w-full pt-4 border-t space-y-3 ${darkMode ? 'border-slate-800' : 'border-slate-150'}`}>
            <div className="flex justify-between items-center text-xs">
              <span className={`font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Study Streak</span>
              <span className="font-bold text-orange-500">{user.streak} Days</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className={`font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Study Points</span>
              <span className="font-bold text-amber-500">{user.points} XP</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className={`font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Current Goal</span>
              <span className={`font-bold truncate max-w-[120px] ${darkMode ? 'text-violet-300' : 'text-violet-605'}`}>{activeGoal.topic}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Edits & Preference Checkboxes */}
        <form onSubmit={handleSave} className={`border rounded-2xl p-6 space-y-6 shadow-sm transition-colors ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-205 text-slate-800'}`}>
          <div className="space-y-4">
            <h3 className={`text-sm font-bold uppercase tracking-widest ${darkMode ? 'text-slate-202' : 'text-slate-800'}`}>Account Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>User Handle</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-slate-450" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border outline-none text-xs sm:text-sm transition-all ${darkMode ? 'bg-slate-950 border-slate-850 text-slate-200 focus:border-violet-550 focus:ring-1 focus:ring-violet-500/50' : 'bg-slate-50 border-slate-202 text-slate-805 focus:border-violet-400 focus:ring-1 focus:ring-violet-300'}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-450" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border outline-none text-xs sm:text-sm transition-all ${darkMode ? 'bg-slate-950 border-slate-850 text-slate-200 focus:border-violet-550 focus:ring-1 focus:ring-violet-500/50' : 'bg-slate-50 border-slate-202 text-slate-805 focus:border-violet-400 focus:ring-1 focus:ring-violet-300'}`}
                  />
                </div>
              </div>
            </div>

            {/* Quick Avatar selection */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-widest mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Choose Avatar Picture</label>
              <div className="flex gap-2">
                {avatarsList.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatar(url)}
                    className={`
                      w-10 h-10 rounded-full overflow-hidden border-2 transition-all duration-200 cursor-pointer
                      ${avatar === url 
                        ? 'border-violet-500 scale-105 ring-2 ring-violet-500/10' 
                        : 'border-transparent opacity-60 hover:opacity-100'}
                    `}
                  >
                    <img src={url} alt="option" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={`space-y-4 pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-150'}`}>
            <h3 className={`text-sm font-bold uppercase tracking-widest ${darkMode ? 'text-slate-202' : 'text-slate-800'}`}>System Preferences</h3>
            
            <div className="space-y-3">
              {/* Option 1 */}
              <div className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-202 shadow-sm'}`}>
                <div className="flex gap-2">
                  <Bell className="w-4.5 h-4.5 text-violet-500 mt-0.5" />
                  <div>
                    <p className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Email Goal Reminders</p>
                    <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Get notified when you miss daily study goals.</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="w-4.5 h-4.5 accent-violet-650 cursor-pointer shadow-sm"
                />
              </div>

              {/* Option 2 */}
              <div className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-202 shadow-sm'}`}>
                <div className="flex gap-2">
                  <Eye className="w-4.5 h-4.5 text-violet-500 mt-0.5" />
                  <div>
                    <p className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Modern Dark Theme</p>
                    <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>High contrast dark palettes optimized for late studies.</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={darkMode}
                  onChange={(e) => setDarkMode(!darkMode)}
                  className="w-4.5 h-4.5 accent-violet-650 cursor-pointer shadow-sm"
                />
              </div>
            </div>
          </div>

          <div className={`flex justify-end pt-3 border-t ${darkMode ? 'border-slate-850' : 'border-slate-150'}`}>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-violet-605 hover:bg-violet-505 text-white font-bold text-xs sm:text-sm shadow-md shadow-violet-500/10 hover:shadow-violet-500/25 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Save className="w-4.5 h-4.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>

      </div>

    </div>
  );
};
