import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass-card border-x-0 border-t-0 border-b border-slate-700 z-40 flex items-center px-6 justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]">
          CB
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          CustomBuilder
        </span>
      </div>
      
      <div className="flex items-center gap-6">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `font-medium transition-colors ${isActive ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink 
          to="/orders" 
          className={({ isActive }) => 
            `font-medium transition-colors ${isActive ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`
          }
        >
          Customer Orders
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
