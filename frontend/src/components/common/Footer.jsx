import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#09090B] pt-16 pb-12 text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 p-[1px]">
                <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                    <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
                  </svg>
                </div>
              </div>
              <span className="font-semibold text-white tracking-tight">CodeLab AI</span>
            </div>
            <p className="text-sm text-white/50 max-w-sm mb-6 leading-relaxed">
              The collaborative AI coding environment. One room. One team. Infinite possibilities. Build together without context switching.
            </p>
            <div className="flex items-center gap-2 text-xs text-white/50 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>All Systems Operational • WebContainers v1.5</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4 font-mono">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/workspace" className="hover:text-white transition">Collaborative Room</Link></li>
              <li><a href="#features" className="hover:text-white transition">AI Code Generation</a></li>
              <li><a href="#features" className="hover:text-white transition">In-Browser Terminal</a></li>
              <li><a href="#features" className="hover:text-white transition">WebContainers</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing & Plans</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4 font-mono">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition">GitHub Repo</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">Documentation</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">CLI Tools</a></li>
              <li><a href="#use-cases" className="hover:text-white transition">Customer Stories</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">Release Notes v2.4</a></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4 font-mono">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#hero" className="hover:text-white transition">About CodeLab</a></li>
              <li><a href="mailto:team@codelab.ai" className="hover:text-white transition">Contact Engineering</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Security & Sandbox</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>© 2026 CodeLab AI, Inc. Built for teams that love building.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white/70 transition cursor-pointer">Security Audited</span>
            <span className="hover:text-white/70 transition cursor-pointer">SOC-2 Type II Compliant</span>
            <span className="hover:text-white/70 transition cursor-pointer">Zero Host Execution Leakage</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
