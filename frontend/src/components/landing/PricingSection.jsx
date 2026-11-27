import React from 'react';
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
      'Real-time Firestore room sync'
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
      'Unlimited AI Code Generations',
      'Ultra-low latency room sync',
      'Persistent project snapshots',
      'Export to GitHub in 1-click',
      'Priority email & chat support'
    ],
    cta: 'Upgrade to Pro',
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    frequency: 'annual billing',
    badge: 'Enterprise Security',
    description: 'Custom governance, self-hosted deployment options, and dedicated support.',
    features: [
      'Dedicated private cloud or on-prem deployment',
      'SAML 2.0 / Okta SSO & SCIM',
      'Audit log streams & compliance reports',
      'Zero data retention AI guarantees',
      'Dedicated solutions engineer',
      '99.99% uptime SLA'
    ],
    cta: 'Talk to Engineering',
    highlighted: false
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-[#FFF9F5] border-t border-[#E9E1DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E98B70]/10 border border-[#E98B70]/20 text-[#E98B70] text-xs font-mono font-medium uppercase tracking-widest mb-4">
            Transparent Pricing
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#20212A] tracking-tight mb-4">
            Predictable plans for <br />
            <span className="text-[#E98B70]">
              teams of every size.
            </span>
          </h2>
          <p className="font-sans text-[#66636A] text-base sm:text-lg">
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
                  ? 'bg-white border-2 border-[#E98B70] shadow-xl -translate-y-2'
                  : 'bg-white border border-[#E9E1DC] shadow-sm hover:border-[#66636A]/30'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#E98B70] text-white font-mono text-xs font-semibold uppercase tracking-wider shadow-md">
                  {tier.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading text-xl font-bold text-[#20212A]">{tier.name}</h3>
                </div>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-heading text-4xl font-extrabold text-[#20212A]">{tier.price}</span>
                  <span className="font-sans text-xs text-[#66636A]">/{tier.frequency}</span>
                </div>

                <p className="font-sans text-sm text-[#66636A] mb-6 leading-relaxed">
                  {tier.description}
                </p>

                <div className="border-t border-[#E9E1DC] pt-6 mb-8 space-y-3">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-[#20212A] font-sans">
                      <i className="ri-check-line text-[#E98B70] font-bold"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                to="/register"
                className={`w-full py-3 rounded-xl font-sans text-sm font-semibold text-center transition ${
                  tier.highlighted
                    ? 'bg-[#E98B70] hover:bg-[#d67b61] text-white shadow-md'
                    : 'bg-[#20212A] hover:bg-[#343644] text-white'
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
