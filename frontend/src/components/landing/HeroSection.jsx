import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-sky-500/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Release / Innovation Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono mb-8 hover:border-purple-500/40 transition">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-white/60">CodeLab 2.0 Released:</span>
          <span className="text-purple-300 font-medium">In-Browser WebContainers & Live AI Co-editing</span>
          <i className="ri-arrow-right-s-line text-white/40"></i>
        </div>

        {/* Master Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]">
          Your team's next big idea <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-white via-white/90 to-purple-300 bg-clip-text text-transparent">
            starts in one room.
          </span>
        </h1>

        {/* Supporting description */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/60 mb-10 leading-relaxed font-normal">
          Generate code with AI, collaborate with your team in real time, and run your ideas instantly. Everything your development team needs, together in one workspace.
        </p>

        {/* CTA Button Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            to="/register"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-base shadow-xl shadow-purple-600/25 hover:shadow-purple-500/35 transition active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Start Coding for Free</span>
            <i className="ri-arrow-right-line"></i>
          </Link>

          <Link
            to="/workspace"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white/90 hover:text-white font-medium text-base border border-white/[0.1] hover:border-white/[0.2] transition active:scale-95 flex items-center justify-center gap-2"
          >
            <i className="ri-terminal-box-line text-purple-400"></i>
            <span>Explore the Workspace</span>
          </Link>
        </div>

        {/* Trust Indicator */}
        <div className="flex items-center justify-center gap-3 text-xs text-white/40 font-mono">
          <div className="flex -space-x-1.5 overflow-hidden">
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#09090B]" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#09090B]" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#09090B]" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#09090B]" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
          </div>
          <span className="w-1 h-1 rounded-full bg-white/20"></span>
          <span>Built for teams that love building.</span>
          <span className="w-1 h-1 rounded-full bg-white/20"></span>
          <span className="text-emerald-400">No credit card required</span>
        </div>
      </div>
    </section>
  );
}
