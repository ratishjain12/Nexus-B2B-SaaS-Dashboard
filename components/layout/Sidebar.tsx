import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  Settings, 
  LogOut, 
  X,
  PieChart,
  Hexagon
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', to: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Analytics', to: '/analytics', icon: <PieChart size={20} /> }, 
    { name: 'Customers', to: '/users', icon: <Users size={20} /> },
    { name: 'Activity', to: '/activity', icon: <Activity size={20} /> },
    { name: 'Settings', to: '/settings', icon: <Settings size={20} /> },
  ];

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-100 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}>
        <div className="flex h-full flex-col px-6 py-6">
          {/* Logo Area */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3 font-bold text-slate-900 text-2xl tracking-tight">
              <div className="h-10 w-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-lg shadow-brand-600/30">
                <Hexagon size={24} fill="currentColor" className="text-white" />
              </div>
              <span>Nexus</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="md:hidden text-slate-400 hover:text-slate-600"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            <p className="px-4 text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Menu</p>
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={handleLinkClick}
                className={({ isActive }) => `
                  group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200
                  ${isActive 
                    ? 'bg-brand-50 text-brand-700 shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'}>
                       {link.icon}
                    </span>
                    {link.name}
                    {link.name === 'Dashboard' && (
                        <span className="ml-auto bg-brand-100 text-brand-700 py-0.5 px-2 rounded-full text-xs font-bold">12+</span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* User Profile / Footer */}
          <div className="mt-auto">
             <div className="bg-slate-50 p-4 rounded-3xl mb-4 border border-slate-100">
                <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-8 rounded-full bg-brand-100 flex items-center justify-center">
                        <span className="text-brand-700 text-xs font-bold">PRO</span>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-900">Upgrade to Pro</p>
                        <p className="text-[10px] text-slate-500">Unlock all features</p>
                    </div>
                </div>
                <button className="w-full bg-slate-900 text-white text-xs font-bold py-2 rounded-xl hover:bg-slate-800 transition-colors">
                    Upgrade Now
                </button>
             </div>

            <button className="group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;