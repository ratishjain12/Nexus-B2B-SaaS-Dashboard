import React from 'react';
import { Menu, Bell, Search, Settings } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="flex h-20 w-full items-center justify-between px-4 md:px-8 bg-transparent">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="rounded-xl p-2 text-slate-500 hover:bg-white md:hidden shadow-sm border border-transparent hover:border-slate-100 transition-all"
        >
          <Menu size={24} />
        </button>
        
        {/* Search Bar */}
        <div className="relative hidden md:block group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
          <input
            type="text"
            placeholder="Search task, project..."
            className="h-12 w-80 rounded-full border-none bg-white pl-12 pr-4 text-sm font-medium text-slate-700 shadow-soft outline-none ring-1 ring-slate-100 transition-all focus:ring-2 focus:ring-brand-500/20"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 font-sans text-[10px] font-medium text-slate-500">⌘K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-full h-12 w-12 bg-white text-slate-500 hover:text-brand-600 hover:shadow-md border border-slate-100 flex items-center justify-center transition-all">
          <Bell size={20} />
          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        
        <div className="flex items-center gap-3 pl-2 cursor-pointer rounded-full bg-white p-1.5 pr-4 border border-slate-100 hover:shadow-md transition-all">
          <img 
            src="https://picsum.photos/100/100?random=50" 
            alt="User" 
            className="h-9 w-9 rounded-full object-cover ring-2 ring-slate-100"
          />
          <div className="hidden sm:block text-left leading-tight">
            <p className="text-sm font-bold text-slate-900">Totok Michael</p>
            <p className="text-[10px] font-medium text-slate-400">Product Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;