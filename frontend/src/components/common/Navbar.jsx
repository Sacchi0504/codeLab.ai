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
    <header className="sticky top-0 z-40 w-full border-b border-[#E9E1DC] bg-[#FFF9F5]/90 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#E98B70] flex items-center justify-center text-white shadow-sm shadow-[#E98B70]/30 group-hover:bg-[#D77A5F] transition duration-200">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
              <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
            </svg>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-heading font-bold text-[#20212A] tracking-tight text-xl">CodeLab</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E98B70]"></span>
          </div>
        </Link>

        {/* Center Nav Links (PRD 3.1: Product, Solutions, Pricing, Resources) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#66636A]">
          <button 
            onClick={() => scrollToSection('features')}
            className="hover:text-[#20212A] transition duration-150 cursor-pointer"
          >
            Product
          </button>
          <button 
            onClick={() => scrollToSection('collaboration')}
            className="hover:text-[#20212A] transition duration-150 cursor-pointer"
          >
            Solutions
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="hover:text-[#20212A] transition duration-150 cursor-pointer"
          >
            Pricing
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-[#20212A] transition duration-150 cursor-pointer"
          >
            Resources
          </button>
        </nav>

        {/* Right CTA Area (PRD 3.1: Sign In, Get Started) */}
        <div className="hidden sm:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="text-sm font-medium text-[#20212A] hover:text-[#E98B70] transition px-3 py-1.5 rounded-lg hover:bg-black/5"
              >
                Dashboard
              </Link>
              <Link
                to="/workspace"
                className="flex items-center gap-2 text-sm font-medium bg-[#20212A] hover:bg-[#171B21] text-white px-4 py-2 rounded-lg transition active:scale-95 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-[#8FC99B] animate-pulse"></span>
                <span>Enter Workspace</span>
              </Link>
              <button
                onClick={logout}
                title="Logout"
                className="text-[#66636A] hover:text-[#20212A] p-2 text-sm transition"
              >
                <i className="ri-logout-box-r-line"></i>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium text-[#66636A] hover:text-[#20212A] transition px-3 py-1.5"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-[#E98B70] hover:bg-[#D77A5F] text-white px-4 py-2 rounded-lg shadow-sm shadow-[#E98B70]/30 transition active:scale-95 font-medium"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            to="/register"
            className="text-xs font-medium bg-[#E98B70] text-white px-2.5 py-1.5 rounded-md"
          >
            Get Started
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#20212A] hover:text-[#E98B70] rounded-lg focus:outline-none"
          >
            <i className={mobileMenuOpen ? "ri-close-line text-xl" : "ri-menu-line text-xl"}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E9E1DC] bg-[#FFF9F5] px-4 pt-3 pb-6 flex flex-col gap-3">
          <button 
            onClick={() => scrollToSection('features')}
            className="text-left text-sm font-medium text-[#66636A] hover:text-[#20212A] py-1.5"
          >
            Product
          </button>
          <button 
            onClick={() => scrollToSection('collaboration')}
            className="text-left text-sm font-medium text-[#66636A] hover:text-[#20212A] py-1.5"
          >
            Solutions
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="text-left text-sm font-medium text-[#66636A] hover:text-[#20212A] py-1.5"
          >
            Pricing
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-left text-sm font-medium text-[#66636A] hover:text-[#20212A] py-1.5"
          >
            Resources
          </button>
          <div className="pt-3 border-t border-[#E9E1DC] flex flex-col gap-2">
            <Link
              to="/login"
              className="w-full text-center py-2 text-sm font-medium text-[#20212A] bg-white border border-[#E9E1DC] rounded-lg"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="w-full text-center py-2 text-sm font-medium bg-[#E98B70] text-white rounded-lg shadow-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
