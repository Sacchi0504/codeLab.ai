import React from 'react';

const FEATURES = [
  {
    number: '01',
    title: 'AI Code Generation',
    description: 'Transform high-level natural language prompts into clean, idiomatic code snippets, algorithms, and full components with integrated diff previews.',
    icon: 'ri-sparkling-fill',
    accent: 'purple',
    highlight: 'Context-Aware AI',
    detail: 'Understands your entire room file structure and dependencies in real time.'
  },
  {
    number: '02',
    title: 'Real-Time Collaboration',
    description: 'Experience sub-15ms peer synchronization. See teammate cursors, selections, and active files in real time without merge conflicts or lag.',
    icon: 'ri-team-line',
    accent: 'blue',
    highlight: 'CRDT & WebSockets',
    detail: 'Synchronized AST parsing ensures lossless concurrent multi-user editing.'
  },
  {
    number: '03',
    title: 'Collaborative Rooms',
    description: 'Create private or team rooms in one click. Invite developers via secure shareable links with granular host and contributor access controls.',
    icon: 'ri-door-open-line',
    accent: 'purple',
    highlight: 'Instant Shareable URLs',
    detail: 'Persistent workspaces with isolated memory sandboxes per room.'
  },
  {
    number: '04',
    title: 'Built-in Code Execution',
    description: 'Run JavaScript, TypeScript, and Node.js directly inside your browser powered by WebContainers. Zero cloud spin-up latency and full terminal output.',
    icon: 'ri-terminal-box-line',
    accent: 'emerald',
    highlight: 'In-Browser WebContainers',
    detail: 'Safe, client-side sandboxed execution with live stdout and console capturing.'
  },
  {
    number: '05',
    title: 'Team Communication',
    description: 'Discuss architectural decisions and bugs without ever leaving your IDE. Share highlighted code snippets, typing indicators, and emoji reactions.',
    icon: 'ri-chat-voice-line',
    accent: 'blue',
    highlight: 'Contextual In-IDE Chat',
    detail: 'Click any snippet in chat to instantly navigate to the exact editor line.'
  },
  {
    number: '06',
    title: 'Instant Code Sharing',
    description: 'Whenever AI generates an optimized solution, broadcast it to all participants in one click or apply it directly into your active workspace.',
    icon: 'ri-share-forward-line',
    accent: 'purple',
    highlight: 'One-Click Broadcast',
    detail: 'Keep the entire team synchronized on every AI suggestion and refactor.'
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative border-t border-white/[0.06] bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest mb-4">
            Engineered For Modern Dev Teams
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Everything your team needs, <br />
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              unified in one workspace.
            </span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg">
            Say goodbye to jumping between Discord, GitHub PRs, Claude/ChatGPT, and local editors. CodeLab AI brings the entire workflow into a shared canvas.
          </p>
        </div>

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
