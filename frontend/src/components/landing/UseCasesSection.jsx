import React, { useState } from 'react';

const USE_CASES = [
  {
    id: 'hackathons',
    title: 'Hackathon Teams',
    tag: 'Rapid Prototyping',
    icon: 'ri-trophy-line',
    headline: 'Build and ship full-stack MVPs in 24 hours without Git merge hell.',
    description: 'When every minute counts, eliminate boilerplate setup. Your entire hackathon team can co-author the frontend, backend, and prompt engineering in one shared room.',
    perks: ['Zero-install environment', 'Simultaneous editing without branch conflicts', 'Instant AI component prototyping']
  },
  {
    id: 'startups',
    title: 'Startup Development Teams',
    tag: 'Fast Iteration',
    icon: 'ri-rocket-2-line',
    headline: 'Conduct pair programming, code reviews, and architectural spikes.',
    description: 'Senior engineers can walk junior teammates through codebases interactively. Review pull requests live and experiment with architectural patterns together.',
    perks: ['Real-time interactive code reviews', 'Isolated sandboxes per feature experiment', 'Safe client-side execution sandbox']
  },
  {
    id: 'students',
    title: 'Student Project Teams',
    tag: 'Academic Projects',
    icon: 'ri-graduation-cap-line',
    headline: 'Collaborate on university assignments and computer science labs.',
    description: 'No more "it works on my machine" excuses. Every student sees identical code and runs identical WebContainer runtimes in browser tabs.',
    perks: ['Uniform runtime across Mac, Windows, Linux, Chromebook', 'Built-in chat with code snippet syntax', 'Step-by-step AI code explanations']
  },
  {
    id: 'communities',
    title: 'Programming Communities',
    tag: 'Workshops & Events',
    icon: 'ri-community-line',
    headline: 'Host live coding streams, technical workshops, and coding katas.',
    description: 'Streamers and meetup organizers can spin up a public room and let hundreds of viewers watch live AST execution or submit real-time suggestions.',
    perks: ['Viewer/read-only participant mode', 'Shareable invite codes', 'Live terminal output broadcast']
  },
  {
    id: 'learners',
    title: 'Developers Learning Together',
    tag: 'Peer Learning',
    icon: 'ri-book-read-line',
    headline: 'Tackle LeetCode, algorithms, and new languages with friends.',
    description: 'Pair up with a study buddy. Write algorithms, analyze time/space complexity with the AI assistant, and verify edge cases directly in the console.',
    perks: ['Built-in console for algorithm testing', 'Interactive AI bug-fix breakdown', 'Shared problem-solving canvas']
  }
];

export default function UseCasesSection() {
  const [selectedCase, setSelectedCase] = useState(USE_CASES[0]);

  return (
    <section id="use-cases" className="py-24 relative bg-[#09090B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest mb-4">
            Versatile Workflows
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Built for how developers <br />
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              actually collaborate.
            </span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg">
            From late-night hackathon sprints to production engineering spikes, CodeLab AI adapts to your team's rhythm.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {USE_CASES.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedCase(item)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition duration-200 ${
                selectedCase.id === item.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-[#111114] text-white/70 hover:text-white hover:bg-[#151519] border border-white/[0.08]'
              }`}
            >
              <i className={item.icon}></i>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Case Detailed Showcase */}
        <div className="rounded-2xl bg-[#111114] border border-white/[0.08] p-8 md:p-12 relative overflow-hidden">
          <div className="max-w-3xl">
            <div className="inline-block px-3 py-1 rounded bg-purple-500/15 text-purple-300 font-mono text-xs uppercase tracking-wider mb-4 border border-purple-500/20">
              {selectedCase.tag}
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
              {selectedCase.headline}
            </h3>

            <p className="text-white/60 text-base leading-relaxed mb-8">
              {selectedCase.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.08]">
              {selectedCase.perks.map((perk, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <i className="ri-checkbox-circle-fill text-purple-400 text-base mt-0.5"></i>
                  <span className="text-sm font-medium text-white/80">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
