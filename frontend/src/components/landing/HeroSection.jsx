import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const scrollToPreview = () => {
    const el = document.getElementById('preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-16 pb-14 md:pt-24 md:pb-20 overflow-hidden bg-[#FFF9F5]">
      {/* Subtle warm ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E98B70]/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-[#A99BE8]/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1DC] text-xs font-mono mb-8 shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-[#E98B70]"></span>
          <span className="text-[#66636A]">CodeLab Platform:</span>
          <span className="text-[#20212A] font-semibold">AI Coding Workspace & Live Rooms</span>
          <i className="ri-sparkling-fill text-[#A99BE8]"></i>
        </div>

        {/* Master Headline (PRD 3.2: "Code. Collaborate. Build Better.") */}
        <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#20212A] mb-6 leading-[1.08]">
          Code. Collaborate. <br className="hidden sm:block" />
          <span className="text-[#E98B70]">
            Build Better.
          </span>
        </h1>

        {/* Supporting description (PRD 3.2) */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-[#66636A] mb-10 leading-relaxed font-sans">
          An AI-powered collaborative coding platform for modern developers. Write code, understand programming concepts, receive contextual AI assistance, and build together in real time.
        </p>

        {/* CTA Button Group (PRD 3.2: "Start Coding Free" & "Watch Demo") */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#E98B70] hover:bg-[#D77A5F] text-white font-medium text-base shadow-md shadow-[#E98B70]/25 transition active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Start Coding Free</span>
            <i className="ri-arrow-right-line"></i>
          </Link>

          <button
            onClick={scrollToPreview}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-[#FAF6F2] text-[#20212A] font-medium text-base border border-[#E9E1DC] transition active:scale-95 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <i className="ri-play-circle-line text-[#E98B70] text-lg"></i>
            <span>Watch Demo</span>
          </button>
        </div>

        {/* Authentic Trust Indicator (PRD 3.3: no fake statistics or fabricated claims) */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#66636A] font-sans">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full border border-[#E9E1DC] shadow-xs">
            <i className="ri-shield-check-line text-[#8FC99B]"></i>
            <span className="text-[#20212A] font-medium">Safe Sandbox</span>
            <span>(In-Browser WebContainers)</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full border border-[#E9E1DC] shadow-xs">
            <i className="ri-robot-2-line text-[#A99BE8]"></i>
            <span className="text-[#20212A] font-medium">Groq LLMs</span>
            <span>(Low Latency)</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full border border-[#E9E1DC] shadow-xs">
            <i className="ri-team-line text-[#E98B70]"></i>
            <span className="text-[#20212A] font-medium">Real-Time</span>
            <span>(CRDT Sync)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
