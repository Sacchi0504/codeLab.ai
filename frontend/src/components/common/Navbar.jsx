import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/user.context';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-400 p-[1px] shadow-lg shadow-purple-600/20 group-hover:shadow-purple-500/40 transition duration-300">
            <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400 group-hover:scale-110 transition duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
                <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
              </svg>
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-semibold text-white tracking-tight text-lg">CodeLab</span>
            <span className="text-xs px-1.5 py-0.5 rounded font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">AI</span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/70">
          <button 
            onClick={() => scrollToSection('features')}
            className="hover:text-white transition duration-150 cursor-pointer"
          >
            Product
          </button>
          <button 
            onClick={() => scrollToSection('features')}
            className="hover:text-white transition duration-150 cursor-pointer"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-white transition duration-150 cursor-pointer"
          >
            How It Works
          </button>
          <button 
            onClick={() => scrollToSection('use-cases')}
            className="hover:text-white transition duration-150 cursor-pointer"
          >
            Developers
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="hover:text-white transition duration-150 cursor-pointer"
          >
            Pricing
          </button>
        </nav>

        {/* Right CTA Area */}
        <div className="hidden sm:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="text-sm font-medium text-white/80 hover:text-white transition px-3 py-1.5 rounded-lg hover:bg-white/5"
              >
                Dashboard
              </Link>
              <Link
                to="/workspace"
                className="flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-4 py-2 rounded-lg shadow-lg shadow-purple-600/25 transition active:scale-95"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Enter Workspace</span>
              </Link>
              <button
                onClick={logout}
                title="Logout"
                className="text-white/40 hover:text-white/80 p-2 text-sm transition"
              >
                <i className="ri-logout-box-r-line"></i>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium text-white/70 hover:text-white transition px-3 py-1.5"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-4 py-2 rounded-lg shadow-lg shadow-purple-600/25 transition active:scale-95"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            to="/workspace"
            className="text-xs font-medium bg-purple-600/20 text-purple-300 border border-purple-500/30 px-2.5 py-1.5 rounded-md"
          >
            Live Room
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white/70 hover:text-white rounded-lg focus:outline-none"
          >
            <i className={mobileMenuOpen ? "ri-close-line text-xl" : "ri-menu-line text-xl"}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#09090B] px-4 pt-3 pb-6 flex flex-col gap-3">
          <button 
            onClick={() => scrollToSection('features')}
            className="text-left text-sm font-medium text-white/70 hover:text-white py-1.5"
          >
            Product & Features
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-left text-sm font-medium text-white/70 hover:text-white py-1.5"
          >
            How It Works
          </button>
          <button 
            onClick={() => scrollToSection('use-cases')}
            className="text-left text-sm font-medium text-white/70 hover:text-white py-1.5"
          >
            Developers & Use Cases
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="text-left text-sm font-medium text-white/70 hover:text-white py-1.5"
          >
            Pricing
          </button>
          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2">
            <Link
              to="/dashboard"
              className="w-full text-center py-2 text-sm font-medium text-white/80 bg-white/5 rounded-lg"
            >
              Dashboard
            </Link>
            <Link
              to="/workspace"
              className="w-full text-center py-2 text-sm font-medium bg-purple-600 text-white rounded-lg"
            >
              Open Live Workspace
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
