import React from 'react';

const STEPS = [
  {
    step: '01',
    title: 'Create a Room',
    subtitle: 'Zero Setup Required',
    description: 'Launch an isolated collaborative workspace in seconds. Select your runtime template and send an encrypted invitation link to your teammates.',
    icon: 'ri-add-box-line',
    codeSnippet: '$ codelab create --template react-ts\n✔ Room generated: lab-918-delta\n✔ Share URL: https://codelab.ai/room/lab-918'
  },
  {
    step: '02',
    title: 'Build Together',
    subtitle: 'Multi-User & AI Co-Authoring',
    description: 'Write, debug, and pair-program simultaneously. Ask the embedded AI assistant for complex refactors, inspect diffs, and broadcast updates instantly.',
    icon: 'ri-code-s-slash-line',
    codeSnippet: 'Elena: "Refactoring the WebGL pipeline."\nAI: "Generated optimized tensor matrix."\nAlex: "Applied to index.js at line 42."'
  },
  {
    step: '03',
    title: 'Run Your Ideas',
    subtitle: 'Client-Side WebContainers',
    description: 'Hit Run [Ctrl + Enter] to execute JavaScript and Node.js directly within the browser sandbox. Inspect real-time console streams and iterate fast.',
    icon: 'ri-play-circle-line',
    codeSnippet: '⚡ Sandboxed WebContainer boot: 120ms\n✔ Tests passing: 24/24 (0 failures)\n✨ Exit code 0 — Deployment ready'
  }
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 relative bg-[#09090B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono uppercase tracking-widest mb-4">
            Workflow Architecture
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            From idea to running code <br />
            <span className="bg-gradient-to-r from-white via-white/90 to-purple-400 bg-clip-text text-transparent">
              in three simple steps.
            </span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg">
            No local development environment setup, no SSH tunnels, and no dependency mismatch between teammates.
          </p>
        </div>

        {/* Timeline on desktop, vertical on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Subtle connecting connector line on desktop */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-purple-500/30 via-sky-500/30 to-purple-500/30 -translate-y-24 z-0 pointer-events-none"></div>

          {STEPS.map((item, index) => (
            <div
              key={item.step}
              className="relative z-10 flex flex-col justify-between p-6 rounded-xl bg-[#111114] border border-white/[0.08] hover:border-purple-500/40 transition-all duration-300 group hover:shadow-xl hover:shadow-purple-950/20"
            >
              <div>
                {/* Step badge & icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-mono font-bold text-white/90 group-hover:text-purple-400 transition">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/70 group-hover:text-purple-300 group-hover:border-purple-500/30 transition">
                    <i className={`${item.icon} text-lg`}></i>
                  </div>
                </div>

                <div className="text-xs font-mono text-purple-400 uppercase tracking-wider mb-1">
                  {item.subtitle}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Realistic Code Block Preview */}
              <div className="p-3 bg-[#09090B] rounded-lg border border-white/[0.06] font-mono text-[11px] text-white/70 whitespace-pre-line leading-relaxed">
                {item.codeSnippet}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
