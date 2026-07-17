import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  BarChart3, 
  Map, 
  MessageSquare, 
  User, 
  Settings, 
  LogOut, 
  Flame, 
  Award, 
  BookOpen, 
  Menu, 
  X,
  Compass,
  Sun,
  Moon
} from 'lucide-react';

export const Layout = ({ children }) => {
  const { user, isLoggedIn, logoutUser, darkMode, setDarkMode } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // If on landing or login, do not show the full sidebar dashboard shell
  const isPublicPage = location.pathname === '/' || location.pathname === '/login';

  if (isPublicPage) {
    return (
      <div className={`min-h-screen flex flex-col font-sans transition-colors ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#fbfbfa] text-slate-800'}`}>
        {/* Simple top navbar for landing/login */}
        <header className={`border-b sticky top-0 z-40 px-6 py-4 flex items-center justify-between backdrop-blur-md backdrop-filter transition-colors ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white/70'}`}>
          <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent font-display">
            <Compass className="w-6 h-6 text-violet-400" />
            <span>Learnova AI</span>
          </Link>
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${darkMode ? 'border-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-900/60' : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {isLoggedIn ? (
              <Link to="/dashboard" className="px-4 py-2 rounded-lg bg-violet-605 hover:bg-violet-505 text-sm font-semibold text-white shadow-sm transition-colors">
                Go to Dashboard
              </Link>
            ) : (
              <Link to="/login" className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-colors ${darkMode ? 'border-slate-700 hover:border-slate-500 hover:bg-slate-900' : 'border-slate-250 hover:border-slate-400 hover:bg-slate-50'}`}>
                Login
              </Link>
            )}
          </div>
        </header>
        <main className="flex-1 flex flex-col">
          {children}
        </main>
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { name: 'My Goals', path: '/goals', icon: BookOpen },
    { name: 'Learning Roadmap', path: '/roadmap', icon: Map },
    { name: 'AI Chat Assistant', path: '/chat', icon: MessageSquare },
    { name: 'Progress Tracker', path: '/tracker', icon: Award },
    { name: 'Goal Setup', path: '/goal-setup', icon: Compass },
    { name: 'ProfileSettings', path: '/profile', icon: User }
  ];

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <div className={`min-h-screen flex font-sans transition-colors ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#fbfbfa] text-slate-805'}`}>
      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 border-r p-6 flex flex-col transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-[#f4f4f2] border-slate-200'}
      `}>
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent font-display">
            <Compass className="w-6 h-6 text-violet-455" />
            <span>Learnova AI</span>
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)}
            className={`p-1 rounded-lg lg:hidden transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-100' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Mini-card */}
        <div className={`mb-8 p-4 rounded-xl border flex items-center gap-3 transition-colors ${darkMode ? 'bg-slate-800/40 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm'}`}>
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-10 h-10 rounded-full border border-violet-500/30 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className={`text-sm font-semibold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{user.name}</p>
            <p className="text-xs text-violet-505 dark:text-violet-300 truncate font-semibold">{user.rank}</p>
          </div>
        </div>

        {/* Links */}
        <nav className="space-y-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border
                  ${isActive 
                    ? (darkMode 
                      ? 'bg-violet-600/20 border-violet-500/30 text-violet-300 font-bold' 
                      : 'bg-white border-slate-205 text-slate-800 font-bold shadow-sm') 
                    : (darkMode 
                      ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border-transparent' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50 border-transparent')}
                `}
              >
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-violet-500' : (darkMode ? 'text-slate-400' : 'text-slate-500')}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className={`pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-500 hover:text-rose-450 hover:bg-rose-500/10 border border-transparent transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Main Content Header */}
        <header className={`h-16 border-b px-6 py-4 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md backdrop-filter transition-colors ${darkMode ? 'border-slate-800 bg-slate-900/20' : 'border-slate-200 bg-white/80'}`}>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className={`p-2 rounded-lg lg:hidden transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-100' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-905'}`}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className={`text-lg font-bold md:text-xl capitalize ${darkMode ? 'text-slate-102' : 'text-slate-800'}`}>
              {location.pathname.replace('/', '') || 'Dashboard'}
            </h1>
          </div>

          {/* User Metrics & Quick Info */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${darkMode ? 'border-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-900/60' : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Streak Counter */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold select-none ${darkMode ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' : 'bg-orange-50 border-orange-200 text-orange-600'}`}>
              <Flame className="w-4 h-4 fill-orange-500/20" />
              <span className="hidden sm:inline">{user.streak} Day Study Streak</span>
              <span className="sm:hidden">{user.streak}d</span>
            </div>

            {/* Point Counter */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold select-none ${darkMode ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-amber-50 border-amber-200 text-amber-600'}`}>
              <Award className="w-4 h-4 fill-amber-500/20" />
              <span>{user.points} pts</span>
            </div>

            {/* Profile Dropdown link */}
            <Link to="/profile" className="hidden sm:block">
              <img 
                src={user.avatar} 
                alt="user profile" 
                className="w-8 h-8 rounded-full border border-violet-500/20 hover:border-violet-400 transition-colors object-cover"
              />
            </Link>
          </div>
        </header>

        {/* Dashboard Shell Wrapper */}
        <main className={`flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full transition-colors ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};
