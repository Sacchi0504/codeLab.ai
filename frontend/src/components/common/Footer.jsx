import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E9E1DC] bg-[#FFF9F5] pt-16 pb-12 text-[#66636A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-[#E98B70] flex items-center justify-center text-white shadow-sm">
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                  <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
                </svg>
              </div>
              <span className="font-heading font-bold text-[#20212A] tracking-tight text-lg">CodeLab</span>
            </div>
            <p className="text-sm text-[#66636A] max-w-sm mb-6 leading-relaxed font-sans">
              Code. Collaborate. Build Better. An AI-powered collaborative coding platform for modern developers, student project teams, and fast-moving hackathons.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#66636A] font-mono">
              <span className="w-2 h-2 rounded-full bg-[#8FC99B]"></span>
              <span>All Systems Operational • Real-time CRDT Sync</span>
            </div>
          </div>

          {/* Product (PRD 3.6) */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#20212A] mb-4 font-heading">Product</h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li><Link to="/workspace" className="hover:text-[#E98B70] transition">Coding Workspace</Link></li>
              <li><a href="#features" className="hover:text-[#E98B70] transition">AI Code Generation</a></li>
              <li><a href="#features" className="hover:text-[#E98B70] transition">Real-Time Sync</a></li>
              <li><a href="#features" className="hover:text-[#E98B70] transition">WebContainers</a></li>
              <li><a href="#pricing" className="hover:text-[#E98B70] transition">Pricing & Plans</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#20212A] mb-4 font-heading">Resources</h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li><a href="#how-it-works" className="hover:text-[#E98B70] transition">How It Works</a></li>
              <li><a href="#collaboration" className="hover:text-[#E98B70] transition">Collaboration Guide</a></li>
              <li><Link to="/register" className="hover:text-[#E98B70] transition">Getting Started</Link></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#E98B70] transition">GitHub Repository</a></li>
              <li><Link to="/login" className="hover:text-[#E98B70] transition">Developer Portal</Link></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#20212A] mb-4 font-heading">Company & Legal</h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li><a href="#hero" className="hover:text-[#E98B70] transition">About CodeLab</a></li>
              <li><a href="mailto:team@codelab.ai" className="hover:text-[#E98B70] transition">Contact Support</a></li>
              <li><a href="#terms" className="hover:text-[#E98B70] transition">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-[#E98B70] transition">Privacy Policy</a></li>
              <li><a href="#security" className="hover:text-[#E98B70] transition">Security Guardrails</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E9E1DC] flex flex-col sm:flex-row items-center justify-between text-xs text-[#66636A] gap-4">
          <p>© 2026 CodeLab. Code. Collaborate. Build Better.</p>
          <div className="flex items-center gap-6">
            <span>Client-side WebContainers</span>
            <span>Cloud Firestore Sync</span>
            <span>Trusted Groq LLM Proxy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
