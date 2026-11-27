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
    headline: 'Tackle algorithms and new languages with friends.',
    description: 'Pair up with a study buddy. Write algorithms, analyze time/space complexity with the AI assistant, and verify edge cases directly in the console.',
    perks: ['Built-in console for algorithm testing', 'Interactive AI bug-fix breakdown', 'Shared problem-solving canvas']
  }
];

export default function UseCasesSection() {
  const [selectedCase, setSelectedCase] = useState(USE_CASES[0]);

  return (
    <section id="use-cases" className="py-24 bg-[#FFF9F5] border-t border-[#E9E1DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E98B70]/10 border border-[#E98B70]/20 text-[#E98B70] text-xs font-mono font-medium uppercase tracking-widest mb-4">
            Versatile Workflows
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#20212A] tracking-tight mb-4">
            Built for how developers <br />
            <span className="text-[#E98B70]">
              actually collaborate.
            </span>
          </h2>
          <p className="font-sans text-[#66636A] text-base sm:text-lg">
            From late-night hackathon sprints to pair programming and study groups, CodeLab AI adapts to your workflow.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {USE_CASES.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedCase(item)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition duration-200 ${
                selectedCase.id === item.id
                  ? 'bg-[#20212A] text-white shadow-md'
                  : 'bg-white text-[#66636A] hover:text-[#20212A] hover:bg-white/80 border border-[#E9E1DC]'
              }`}
            >
              <i className={item.icon}></i>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Case Detailed Showcase */}
        <div className="rounded-2xl bg-white border border-[#E9E1DC] p-8 md:p-12 shadow-sm">
          <div className="max-w-3xl">
            <div className="inline-block px-3 py-1 rounded bg-[#E98B70]/10 text-[#E98B70] font-mono text-xs uppercase tracking-wider mb-4 border border-[#E98B70]/20">
              {selectedCase.tag}
            </div>

            <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#20212A] mb-4 leading-tight">
              {selectedCase.headline}
            </h3>

            <p className="font-sans text-[#66636A] text-base leading-relaxed mb-8">
              {selectedCase.description}
            </p>

            <div className="space-y-3">
              {selectedCase.perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#B6CDB5]/30 flex items-center justify-center text-[#20212A]">
                    <i className="ri-check-line text-xs"></i>
                  </div>
                  <span className="font-sans text-sm text-[#20212A] font-medium">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
