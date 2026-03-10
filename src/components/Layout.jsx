import { Outlet, NavLink } from 'react-router-dom';
import { Search, Bell, Settings, Moon, Hexagon } from 'lucide-react';

export default function Layout() {
  const navLinkClass = ({ isActive }) => 
    isActive ? "text-indigo-600 font-medium" : "text-gray-500 hover:text-gray-900";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* HEADER : bg-white (fond blanc), border-b (bordure en bas) */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center gap-8">
          {/* Logo TechCorp */}
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Hexagon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">TechCorp</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/" className={navLinkClass}>Dashboard</NavLink>
            <NavLink to="/tools" className={navLinkClass}>Tools</NavLink>
            <NavLink to="/analytics" className={navLinkClass}>Analytics</NavLink>
            <NavLink to="/settings" className={navLinkClass}>Settings</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search tools..." 
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
            />
          </div>

          <button className="p-2 text-gray-400 hover:text-gray-600"><Moon className="w-5 h-5" /></button>
          <button className="p-2 text-gray-400 hover:text-gray-600 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600"><Settings className="w-5 h-5" /></button>
          
          <div className="w-8 h-8 bg-gray-200 rounded-full border border-gray-300 ml-2"></div>
        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}