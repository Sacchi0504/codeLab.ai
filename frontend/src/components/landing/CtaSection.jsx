import React from 'react';
import { Link } from 'react-router-dom';

export default function CtaSection() {
  return (
    <section className="py-24 bg-[#FFF9F5] border-t border-[#E9E1DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-14 bg-[#20212A] text-center shadow-xl text-white">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E98B70]/20 border border-[#E98B70]/30 text-[#E98B70] text-xs font-mono font-medium uppercase tracking-widest mb-6">
            Code together. Create without limits.
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Stop switching tabs. <br />
            <span className="text-[#E98B70]">
              Start building together.
            </span>
          </h2>

          <p className="max-w-xl mx-auto font-sans text-base sm:text-lg text-[#A8AFB9] mb-10 leading-relaxed">
            Your next project deserves a better workspace. Invite your team, spin up an AI assistant, and run code in real time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white font-sans font-semibold text-base shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Create Your First Room</span>
              <i className="ri-arrow-right-line"></i>
            </Link>

            <Link
              to="/workspace"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#292F39] hover:bg-[#343c49] text-white font-sans font-medium text-base border border-white/10 transition active:scale-95 flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#8FC99B] animate-pulse"></span>
              <span>Try Live Sandbox</span>
            </Link>
          </div>

          <p className="mt-6 text-xs text-[#A8AFB9] font-mono">
            No installation required • Runs in modern browsers • Instant WebContainer sandbox
          </p>
        </div>
      </div>
    </section>
  );
}
