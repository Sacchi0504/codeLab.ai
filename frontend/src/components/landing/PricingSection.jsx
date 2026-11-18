import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const TIERS = [
  {
    name: 'Hobbyist',
    price: '$0',
    frequency: 'forever free',
    badge: 'Open Source & Students',
    description: 'Perfect for student projects, pair programming, and coding sandboxes.',
    features: [
      'Up to 3 collaborative rooms',
      '5 participants per room',
      'In-browser WebContainer runtime',
      '100 AI Code Generations / month',
      'Community Discord support',
      'Standard 15ms room sync'
    ],
    cta: 'Start for Free',
    highlighted: false
  },
  {
    name: 'Team Pro',
    price: '$24',
    frequency: 'per seat / month',
    badge: 'Most Popular',
    description: 'For agile engineering teams building and shipping real products.',
    features: [
      'Unlimited collaborative rooms',
      'Up to 25 participants per room',
      'Unlimited AI Code Generations (GPT-4o & Claude)',
      'Sub-5ms ultra-low latency sync',
      'Persistent WebContainer disk state',
      'Export to GitHub & Vercel in 1-click',
      'Priority 24/7 technical support'
    ],
    cta: 'Upgrade to Pro',
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    frequency: 'annual billing',
    badge: 'Enterprise Security',
    description: 'Custom governance, self-hosted WebContainer nodes, and SSO.',
    features: [
      'Dedicated private cloud or on-prem deployment',
      'SAML 2.0 / Okta SSO & SCIM',
      'Audit log streams & compliance reports',
      'Zero data retention AI guarantees',
      'Dedicated solutions architect',
      '99.99% uptime SLA'
    ],
    cta: 'Talk to Engineering',
    highlighted: false
  }
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 relative bg-[#09090B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-4">
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Predictable plans for <br />
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              teams of every size.
            </span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg">
            Start free with your teammates today. Scale as your codebase and velocity grow.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                tier.highlighted
                  ? 'bg-[#151519] border-2 border-purple-500 shadow-2xl shadow-purple-950/40 -translate-y-2'
                  : 'bg-[#111114] border border-white/[0.08] hover:border-white/20'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-mono text-xs font-semibold uppercase tracking-wider shadow-md">
                  {tier.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  {!tier.highlighted && (
                    <span className="text-xs font-mono text-white/40">{tier.badge}</span>
                  )}
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">{tier.price}</span>
                  <span className="text-xs text-white/50 font-mono">{tier.frequency}</span>
                </div>

                <p className="text-sm text-white/60 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                <div className="space-y-3 pt-6 border-t border-white/[0.08] mb-8">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                      <i className="ri-check-line text-purple-400 text-base mt-0.5"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                to={tier.name === 'Enterprise' ? 'mailto:sales@codelab.ai' : '/register'}
                className={`w-full py-3 rounded-xl font-medium text-center text-sm transition ${
                  tier.highlighted
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/30'
                    : 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
