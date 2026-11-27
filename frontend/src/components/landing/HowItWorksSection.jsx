import React from 'react';

const STEPS = [
  {
    step: '01',
    title: 'Create a Room',
    subtitle: 'Zero Setup Required',
    description: 'Launch an isolated collaborative workspace in seconds. Select your runtime template and send a shareable link to your teammates.',
    icon: 'ri-add-box-line',
    codeSnippet: '$ codelab create --template react-vite\n✔ Room generated: lab-918-delta\n✔ Share URL: https://codelab.ai/room/lab-918'
  },
  {
    step: '02',
    title: 'Build Together',
    subtitle: 'Multi-User & AI Co-Authoring',
    description: 'Write, debug, and pair-program simultaneously. Ask the embedded AI assistant for complex refactors, inspect diffs, and apply changes.',
    icon: 'ri-code-s-slash-line',
    codeSnippet: 'Elena: "Refactoring the WebGL pipeline."\nAI: "Generated optimized tensor matrix."\nAlex: "Applied to index.js at line 42."'
  },
  {
    step: '03',
    title: 'Run Your Ideas',
    subtitle: 'Client-Side WebContainers',
    description: 'Execute code directly within the browser sandbox. Inspect real-time console streams and iterate rapidly without backend execution risk.',
    icon: 'ri-play-circle-line',
    codeSnippet: '⚡ Sandboxed WebContainer boot: 120ms\n✔ Tests passing: 24/24 (0 failures)\n✨ Exit code 0 — Ready to iterate'
  }
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 relative bg-[#FFF9F5] border-t border-[#E9E1DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E1DC] text-[#E98B70] text-xs font-mono uppercase tracking-widest mb-3 shadow-xs font-semibold">
            Workflow Architecture
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#20212A] tracking-tight mb-4">
            From idea to running code <br />
            <span className="text-[#E98B70]">in three simple steps.</span>
          </h2>
          <p className="font-sans text-[#66636A] text-base sm:text-lg leading-relaxed">
            No local development environment setup, no SSH tunnels, and no dependency mismatch between teammates.
          </p>
        </div>

        {/* Timeline cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between p-7 rounded-2xl bg-white border border-[#E9E1DC] hover:border-[#E98B70]/40 transition-all duration-200 shadow-sm hover:shadow-md group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-[#E98B70]">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] border border-[#E9E1DC] flex items-center justify-center text-lg text-[#20212A] group-hover:text-[#E98B70] transition">
                    <i className={item.icon}></i>
                  </div>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#20212A] mb-1">
                  {item.title}
                </h3>
                <span className="text-xs font-sans font-medium text-[#E98B70] mb-3 block">
                  {item.subtitle}
                </span>

                <p className="font-sans text-[#66636A] text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="p-3 bg-[#171B21] rounded-xl font-mono text-[11px] text-[#A8AFB9] overflow-x-auto whitespace-pre leading-relaxed border border-white/5">
                {item.codeSnippet}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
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
