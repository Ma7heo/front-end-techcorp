import { useState } from 'react';
import { Outlet, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { Search, Bell, Settings, Moon, Zap, Menu, X, User, LogOut } from 'lucide-react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams(); // NOUVEAU

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchParams(prev => {
      if (val) prev.set('search', val);
      else prev.delete('search');
      return prev;
    }, { replace: true });
  };

  const navLinkClass = ({ isActive }) => 
    isActive ? "text-indigo-600 font-medium" : "text-gray-500 hover:text-gray-900";

  const getSearchPlaceholder = () => {
    if (location.pathname === '/tools') return "Search in tools catalog...";
    if (location.pathname === '/analytics') return "Search metrics, insights...";
    return "Search tools...";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex items-center justify-between relative z-20">
        
        <div className="flex items-center gap-4 md:gap-8">
          {/* Hamburger Menu */}
          <button 
            className="md:hidden p-1 text-gray-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 hidden sm:block">TechCorp</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/" className={navLinkClass}>Dashboard</NavLink>
            <NavLink to="/tools" className={navLinkClass}>Tools</NavLink>
            <NavLink to="/analytics" className={navLinkClass}>Analytics</NavLink>
            <NavLink to="/settings" className={navLinkClass}>Settings</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          {/* Search bar*/}
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder={getSearchPlaceholder()} 
              value={searchParams.get('search') || ''}
              onChange={handleSearch}
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 transition-all"
            />
          </div>

          <button className="p-2 text-gray-400 hover:text-gray-600 hidden sm:block"><Moon className="w-5 h-5" /></button>
          
          {/* Notifications*/}
          <button className="p-2 text-gray-400 hover:text-gray-600 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full text-[8px] font-bold text-white flex items-center justify-center">
              3
            </span>
          </button>
          
          <button className="p-2 text-gray-400 hover:text-gray-600 hidden sm:block"><Settings className="w-5 h-5" /></button>
          
          {/* User avatar + Dropdown */}
          <div className="relative ml-1 md:ml-2">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full border-2 border-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
            ></button>

            {isProfileOpen && (
              <div className="absolute right-0 top-10 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                <div className="px-4 py-2 border-b border-gray-100 mb-1">
                  <p className="text-sm font-medium text-gray-900">Admin IT</p>
                  <p className="text-xs text-gray-500">admin@techcorp.com</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <User className="w-4 h-4" /> Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-3 relative z-10">
          <input 
            type="text" 
            placeholder={getSearchPlaceholder()} 
            value={searchParams.get('search') || ''}
            onChange={handleSearch}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm mb-4"
          />
          <nav className="flex flex-col gap-3">
            <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClass}>Dashboard</NavLink>
            <NavLink to="/tools" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClass}>Tools</NavLink>
            <NavLink to="/analytics" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClass}>Analytics</NavLink>
            <NavLink to="/settings" onClick={() => setIsMobileMenuOpen(false)} className={navLinkClass}>Settings</NavLink>
          </nav>
        </div>
      )}

      <main className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
}