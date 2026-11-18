import React from 'react';
import { Link } from 'react-router-dom';

export default function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#09090B]">
      {/* Radial ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/15 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-[#151519] to-[#111114] border border-white/[0.1] text-center shadow-2xl shadow-purple-950/30">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest mb-6">
            Code together. Create without limits.
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Stop switching tabs. <br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
              Start building together.
            </span>
          </h2>

          <p className="max-w-xl mx-auto text-base sm:text-lg text-white/60 mb-10 leading-relaxed">
            Your next project deserves a better workspace. Invite your team, spin up an AI assistant, and run code in real time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-base shadow-xl shadow-purple-600/30 hover:shadow-purple-500/40 transition active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Create Your First Room</span>
              <i className="ri-arrow-right-line"></i>
            </Link>

            <Link
              to="/workspace"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white font-medium text-base border border-white/10 transition active:scale-95 flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Try Live Sandbox</span>
            </Link>
          </div>

          <p className="mt-6 text-xs text-white/40 font-mono">
            No installation • Runs in modern browsers • Instant WebContainer sandbox
          </p>
        </div>
      </div>
    </section>
  );
}
