import React from 'react';
import { Link } from 'react-router-dom';

const COLLABORATORS = [
  {
    name: 'Sarah Kim',
    role: 'Frontend Architect',
    color: '#E98B70',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    file: 'src/App.jsx',
    status: 'Editing active component'
  },
  {
    name: 'David Patel',
    role: 'Systems Engineer',
    color: '#38BDF8',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    file: 'src/engine.js',
    status: 'Running WebContainer tests'
  },
  {
    name: 'Elena Vance',
    role: 'AI Engineer',
    color: '#A99BE8',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    file: 'api/groq.js',
    status: 'Reviewing AI code diff'
  }
];

export default function CollaborationSection() {
  return (
    <section id="collaboration" className="py-20 relative bg-[#FFF9F5] border-t border-[#E9E1DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context & Message */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E1DC] text-[#E98B70] text-xs font-mono uppercase tracking-widest mb-4 shadow-xs font-semibold">
              Live Team Collaboration
            </div>
            
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#20212A] tracking-tight mb-5 leading-tight">
              One room. One team. <br />
              <span className="text-[#E98B70]">Real-time synchronization.</span>
            </h2>

            <p className="font-sans text-[#66636A] text-base leading-relaxed mb-8">
              Share a single link to invite peers into your coding room. Every keystroke, active tab selection, and file change is synchronized smoothly across participants with Conflict-Free Replicated Data Types (CRDTs).
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-[#E98B70]/15 text-[#E98B70] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className="ri-check-line text-sm"></i>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-[#20212A] text-sm">Live Presence & Cursor Indicators</h4>
                  <p className="font-sans text-xs text-[#66636A] mt-0.5">See exactly where teammates are typing and what files they are viewing.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-[#A99BE8]/15 text-[#A99BE8] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className="ri-check-line text-sm"></i>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-[#20212A] text-sm">Shared AI Generation & Review</h4>
                  <p className="font-sans text-xs text-[#66636A] mt-0.5">AI responses are visible to everyone in the room with explicit apply and reject controls.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-[#8FC99B]/20 text-[#8FC99B] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className="ri-check-line text-sm"></i>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-[#20212A] text-sm">In-Room Group Chat</h4>
                  <p className="font-sans text-xs text-[#66636A] mt-0.5">Share formatted code snippets with one-click copy and discussion inside the workspace.</p>
                </div>
              </div>
            </div>

            <Link
              to="/workspace"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#20212A] hover:bg-[#171B21] text-white text-sm font-medium transition shadow-sm"
            >
              <span>Try Collaborative Workspace</span>
              <i className="ri-arrow-right-line text-[#E98B70]"></i>
            </Link>
          </div>

          {/* Right Column: Visual Collaboration Activity Card (PRD 3.5) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#E9E1DC] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between pb-5 border-b border-[#E9E1DC] mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#8FC99B] animate-pulse"></span>
                  <span className="font-heading font-bold text-[#20212A] text-sm">Active Room: sprint-alpha-7</span>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#FFF9F5] border border-[#E9E1DC] text-[#66636A]">
                  3 Active Peers
                </span>
              </div>

              {/* Collaborator Activity Cards */}
              <div className="space-y-4 mb-6">
                {COLLABORATORS.map((c) => (
                  <div 
                    key={c.name}
                    className="p-4 rounded-xl bg-[#FFF9F5] border border-[#E9E1DC] flex items-center justify-between transition hover:border-[#E98B70]/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img 
                          src={c.avatar} 
                          alt={c.name} 
                          className="w-10 h-10 rounded-full object-cover ring-2"
                          style={{ ringColor: c.color }}
                        />
                        <span 
                          className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
                          style={{ backgroundColor: c.color }}
                        ></span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-heading font-bold text-sm text-[#20212A]">{c.name}</h5>
                          <span className="text-[11px] font-sans px-2 py-0.5 rounded-full bg-white border border-[#E9E1DC] text-[#66636A]">
                            {c.role}
                          </span>
                        </div>
                        <p className="text-xs text-[#66636A] font-sans mt-0.5">{c.status}</p>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs hidden sm:block">
                      <span className="text-[#E98B70] font-medium">{c.file}</span>
                      <p className="text-[10px] text-[#66636A]">Live synced</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Snippet Broadcast Preview */}
              <div className="p-4 rounded-xl bg-[#171B21] text-[#F4F4F5] font-mono text-xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-[#A8AFB9]">
                  <span className="flex items-center gap-1.5">
                    <i className="ri-chat-3-line text-[#A99BE8]"></i>
                    <span>Room Broadcast • Elena shared snippet</span>
                  </span>
                  <span className="text-[#8FC99B]">Saved to Firestore</span>
                </div>
                <pre className="text-emerald-300 overflow-x-auto whitespace-pre leading-relaxed">
{`// Exported from CodeLab Room
export const useCollaboration = (roomId) => {
  return subscribeToRoom(roomId, (peers) => updatePresence(peers));
};`}
                </pre>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
