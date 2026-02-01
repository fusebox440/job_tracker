import React from "react";
import { Link } from "react-router-dom";
import { logout } from "../../http";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../../feature/user/userSlice";
import { resetSearch, setFilterParams, setJobs, setSuccess } from "../../feature/jobs/jobSlice";
import axios from "axios";
import Search from "./Search";


const Navbar = ({toggleDrawer}) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  
 
  const handleLogout = async () => {
    try {
      const { data } = await logout();
      dispatch(setAuth(data));
    } catch (error) {
      console.log(error);
    }
  };
  
  return (
    <nav className="fixed z-50 w-full glass-card border-b border-slate-700/50 shadow-2xl backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Premium Logo */}
          <Link to="/dashboard" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-ocean-500 via-electric-400 to-ocean-600 rounded-2xl flex items-center justify-center shadow-neon group-hover:shadow-glow-lg transition-all duration-300 group-hover:scale-110">
                <span className="text-white font-bold text-xl font-display neon-text">T</span>
              </div>
              {/* Floating particles effect */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-electric-400 rounded-full opacity-80 animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl bg-gradient-to-r from-slate-100 via-electric-400 to-slate-100 bg-clip-text text-transparent group-hover:from-electric-400 group-hover:via-slate-100 group-hover:to-electric-400 transition-all duration-500">
                trackhiring
              </span>
            </div>
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <Search />
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button
              onClick={toggleDrawer}
              className="md:hidden p-3 rounded-xl glass hover:bg-slate-700/50 transition-all duration-300 text-slate-300 hover:text-electric-400 hover:shadow-glow group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 group-hover:rotate-180 transition-transform duration-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>

            {/* User info and logout - Desktop */}
            <div className="hidden sm:flex items-center space-x-4">
              <div className="glass-card px-4 py-2 rounded-xl border border-slate-600/50">
                <p className="text-sm font-semibold text-slate-100 font-display">{user?.name}</p>
                <p className="text-xs text-electric-400">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-3 rounded-xl glass hover:bg-danger-500/20 hover:border-danger-400/50 transition-all duration-300 text-slate-300 hover:text-danger-400 hover:shadow-glow group"
                title="Sign out"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Premium accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-400 to-transparent opacity-50"></div>
      </div>
    </nav>
  );
};

export default Navbar;
