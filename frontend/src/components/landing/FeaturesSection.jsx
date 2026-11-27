import React from 'react';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Real-Time Collaboration',
    description: 'Collaborate synchronously with your team in shared coding rooms. See teammate presence, active file locations, and live edits synchronized with Yjs CRDT technology.',
    icon: 'ri-team-line',
    badge: 'Synchronous Editing',
    accent: '#E98B70' // Coral
  },
  {
    number: '02',
    title: 'AI-Powered Assistant',
    description: 'Get contextual programming assistance powered by Groq Cloud models. Explain complex logic, detect runtime bugs, generate components, and review proposed changes with apply/reject controls.',
    icon: 'ri-sparkling-fill',
    badge: 'Contextual Intelligence',
    accent: '#A99BE8' // Lavender
  },
  {
    number: '03',
    title: 'Integrated Development Environment',
    description: 'A focused, browser-based coding workspace with JetBrains Mono typography, multi-tab file navigation, and safe client-side execution via WebContainers and sandboxed runtimes.',
    icon: 'ri-terminal-box-line',
    badge: 'Client Sandbox',
    accent: '#8FC99B' // Sage/Success
  },
  {
    number: '04',
    title: 'Project Workspace',
    description: 'Create, organize, and manage collaborative rooms with fine-grained role-based permissions, persistent Cloud Firestore storage, and instant invitation link sharing.',
    icon: 'ri-folder-3-line',
    badge: 'Cloud Persistence',
    accent: '#E98B70' // Coral
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 relative bg-[#FFF9F5] border-t border-[#E9E1DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E1DC] text-[#E98B70] text-xs font-mono uppercase tracking-widest mb-3 shadow-xs font-semibold">
            Platform Capabilities
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#20212A] tracking-tight mb-4">
            Everything your team needs to <br />
            <span className="text-[#E98B70]">build, learn, and iterate.</span>
          </h2>
          <p className="font-sans text-[#66636A] text-base sm:text-lg leading-relaxed">
            CodeLab unites collaborative editing, contextual AI assistance, and safe in-browser execution into a seamless, distraction-free environment.
          </p>
        </div>

        {/* 4 Core Feature Cards (PRD 3.4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CAPABILITIES.map((item) => (
            <div
              key={item.number}
              className="p-8 rounded-2xl bg-white border border-[#E9E1DC] hover:border-[#E98B70]/40 transition-all duration-200 shadow-sm hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition group-hover:scale-105"
                    style={{ backgroundColor: `${item.accent}15`, color: item.accent }}
                  >
                    <i className={item.icon}></i>
                  </div>
                  <span className="text-xs font-mono font-medium text-[#66636A] px-2.5 py-1 rounded-full bg-[#FFF9F5] border border-[#E9E1DC]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#20212A] mb-3 group-hover:text-[#E98B70] transition">
                  {item.title}
                </h3>

                <p className="font-sans text-[#66636A] text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E9E1DC] flex items-center justify-between text-xs font-mono text-[#66636A]">
                <span>Capability {item.number}</span>
                <span className="flex items-center gap-1 font-sans font-medium text-[#20212A] group-hover:text-[#E98B70] transition">
                  Learn more <i className="ri-arrow-right-line"></i>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => (
            <div
              key={feat.number}
              className="group relative rounded-xl p-6 bg-[#111114] border border-white/[0.08] hover:border-purple-500/40 hover:bg-[#151519] transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-purple-950/20"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${
                    feat.accent === 'purple' 
                      ? 'bg-purple-600/15 text-purple-400 border border-purple-500/20 group-hover:bg-purple-600/25' 
                      : feat.accent === 'emerald'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500/25'
                      : 'bg-sky-500/15 text-sky-400 border border-sky-500/20 group-hover:bg-sky-500/25'
                  } transition`}>
                    <i className={`${feat.icon} text-xl`}></i>
                  </div>
                  <span className="text-xs font-mono text-white/30 group-hover:text-white/60 transition">
                    {feat.number}
                  </span>
                </div>

                <div className="inline-block text-[11px] font-mono uppercase tracking-wider text-purple-400 mb-2">
                  {feat.highlight}
                </div>

                <h3 className="text-lg font-semibold text-white mb-2.5 group-hover:text-purple-200 transition">
                  {feat.title}
                </h3>

                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {feat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-xs font-mono text-white/40 flex items-center gap-2">
                <i className="ri-check-line text-emerald-400"></i>
                <span>{feat.detail}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
