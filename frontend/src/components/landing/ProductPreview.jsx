import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductPreview() {
  const [activeTab, setActiveTab] = useState('index.js');
  const [rightPanelTab, setRightPanelTab] = useState('ai'); // 'ai' or 'chat'
  const [isRunning, setIsRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([
    { type: 'stdout', text: '$ node index.js' },
    { type: 'info', text: '⚡ CodeLab Sandbox v2.4 initialized' },
    { type: 'success', text: '✔ Connected to WebSocket room: neural-matrix-sync' },
    { type: 'stdout', text: '📡 4 active peer cursors synchronized' }
  ]);
  const [aiPrompts, setAiPrompts] = useState([
    {
      role: 'user',
      text: 'Add collaborative cursor interpolation and auto-reconnection for peers.'
    },
    {
      role: 'assistant',
      text: 'Here is the synchronized peer calculation with exponential backoff:',
      code: `function withPeerSync(peerId, handler) {
  return async (...args) => {
    try {
      return await handler(...args);
    } catch (err) {
      console.warn(\`[Sync] Reconnecting \${peerId} in 500ms\`);
      await new Promise(r => setTimeout(r, 500));
      return handler(...args);
    }
  };
}`
    }
  ]);

  const handleRunCode = () => {
    setIsRunning(true);
    setTerminalLogs(prev => [
      ...prev,
      { type: 'stdout', text: `$ executing ${activeTab}...` }
    ]);

    setTimeout(() => {
      setTerminalLogs(prev => [
        ...prev,
        { type: 'log', text: '▶ Matrix nodes calculated: [node-1, node-2, node-3, node-4]' },
        { type: 'log', text: '▶ Peer latency average: 14.2ms | Throughput: 540 Mbps' },
        { type: 'success', text: '✔ Process finished with exit code 0 (18ms)' }
      ]);
      setIsRunning(false);
    }, 700);
  };

  return (
    <section id="preview" className="relative px-4 sm:px-6 lg:px-8 pb-24 max-w-7xl mx-auto">
      {/* Outer frame styling */}
      <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-[#E98B70]/30 via-[#E9E1DC] to-[#A99BE8]/20 shadow-xl shadow-black/10">
        <div className="rounded-[15px] bg-[#171B21] overflow-hidden border border-white/10">
          
          {/* Top IDE Window Title Bar */}
          <div className="h-11 bg-[#202630] border-b border-white/[0.08] px-4 flex items-center justify-between text-xs font-mono">
            {/* Window control buttons */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]/80 hover:bg-[#FF5F56] transition inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/80 hover:bg-[#FFBD2E] transition inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-[#8FC99B]/80 hover:bg-[#8FC99B] transition inline-block"></span>
              
              <div className="hidden sm:flex items-center gap-2 ml-4 pl-4 border-l border-white/[0.08] text-[#A8AFB9]">
                <i className="ri-folder-3-line text-[#E98B70]"></i>
                <span className="text-[#F4F4F5]">codelab-workspace</span>
                <span className="text-white/20">/</span>
                <span className="text-[#E98B70]">{activeTab}</span>
              </div>
            </div>

            {/* Room Live Indicator */}
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#8FC99B]/15 border border-[#8FC99B]/30 text-[#8FC99B] font-sans text-xs">
                <span className="w-2 h-2 rounded-full bg-[#8FC99B] animate-pulse"></span>
                <span className="font-medium">Room Live</span>
                <span className="text-white/30">•</span>
                <span className="text-xs">4 teammates connected</span>
              </div>

              {/* Enter Live Room CTA */}
              <Link
                to="/workspace"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#E98B70] hover:bg-[#D77A5F] text-white font-sans transition text-xs font-medium shadow-xs"
              >
                <span>Launch Workspace</span>
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>

          {/* Main IDE Body Grid */}
          <div className="grid grid-cols-12 min-h-[540px] text-sm bg-[#171B21]">
            
            {/* Panel 1: Left Explorer & Team Presence */}
            <div className="hidden lg:flex col-span-2 bg-[#202630] border-r border-white/[0.08] flex-col justify-between p-3 select-none">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8AFB9] mb-3 px-2 flex items-center justify-between">
                  <span>Explorer</span>
                  <i className="ri-more-line"></i>
                </div>

                {/* File Tree */}
                <div className="space-y-0.5 font-mono text-xs mb-6">
                  <button
                    onClick={() => setActiveTab('index.js')}
                    className={`w-full text-left px-2.5 py-1.5 rounded flex items-center gap-2 transition ${
                      activeTab === 'index.js'
                        ? 'bg-[#292F39] text-[#E98B70] font-medium border-l-2 border-[#E98B70]'
                        : 'text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-white/[0.04]'
                    }`}
                  >
                    <i className="ri-javascript-line text-amber-400"></i>
                    <span>index.js</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('App.jsx')}
                    className={`w-full text-left px-2.5 py-1.5 rounded flex items-center gap-2 transition ${
                      activeTab === 'App.jsx'
                        ? 'bg-[#292F39] text-[#E98B70] font-medium border-l-2 border-[#E98B70]'
                        : 'text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-white/[0.04]'
                    }`}
                  >
                    <i className="ri-reactjs-line text-sky-400"></i>
                    <span>App.jsx</span>
                  </button>

                  <div className="px-2.5 py-1.5 text-white/40 flex items-center gap-2">
                    <i className="ri-css3-line text-blue-400"></i>
                    <span>styles.css</span>
                  </div>

                  <div className="px-2.5 py-1.5 text-white/40 flex items-center gap-2">
                    <i className="ri-braces-line text-yellow-400"></i>
                    <span>package.json</span>
                  </div>
                </div>

                {/* Active Participants in Room */}
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#A8AFB9] mb-2 px-2 flex items-center justify-between">
                  <span>Collaborators</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-[#F4F4F5]">4</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-white/[0.03]">
                    <div className="relative">
                      <img className="w-5 h-5 rounded-full" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Alex" />
                      <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#8FC99B] ring-1 ring-[#202630]"></span>
                    </div>
                    <div className="flex-1 truncate">
                      <p className="text-[#F4F4F5] text-[11px] font-medium leading-none">Alex Chen</p>
                      <span className="text-[10px] text-[#E98B70] font-mono">Owner • active in index.js</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded">
                    <div className="relative">
                      <img className="w-5 h-5 rounded-full" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Elena" />
                      <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#8FC99B] ring-1 ring-[#202630]"></span>
                    </div>
                    <div className="flex-1 truncate">
                      <p className="text-[#A8AFB9] text-[11px] font-medium leading-none">Elena Rostova</p>
                      <span className="text-[10px] text-sky-400 font-mono">cursor at line 14</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded">
                    <div className="relative">
                      <img className="w-5 h-5 rounded-full" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Marcus" />
                      <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#8FC99B] ring-1 ring-[#202630]"></span>
                    </div>
                    <div className="flex-1 truncate">
                      <p className="text-[#A8AFB9] text-[11px] font-medium leading-none">Marcus Brody</p>
                      <span className="text-[10px] text-[#8FC99B] font-mono">running tests</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Share invite pill */}
              <div className="p-2.5 rounded-lg bg-[#292F39] border border-white/[0.06] text-xs">
                <div className="flex items-center justify-between text-[#A8AFB9] text-[11px] mb-1">
                  <span>Room ID</span>
                  <span className="text-[#8FC99B]">Active</span>
                </div>
                <p className="font-mono text-[#E98B70] font-medium text-[11px]">lab-492-nyc</p>
              </div>
            </div>

            {/* Panel 2: Center Code Editor */}
            <div className="col-span-12 lg:col-span-7 bg-[#171B21] flex flex-col justify-between border-r border-white/[0.08]">
              
              {/* Tab Header & Action Bar */}
              <div>
                <div className="h-9 bg-[#202630] border-b border-white/[0.08] flex items-center justify-between px-3">
                  <div className="flex items-center gap-1 font-mono text-xs">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#171B21] text-[#F4F4F5] border-t-2 border-[#E98B70] rounded-t text-xs">
                      <span className="w-2 h-2 rounded-full bg-[#E98B70]"></span>
                      <span>{activeTab}</span>
                      <span className="text-white/30 hover:text-white cursor-pointer ml-1">×</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRunCode}
                      disabled={isRunning}
                      className="flex items-center gap-1.5 px-3 py-1 bg-[#E98B70] hover:bg-[#D77A5F] text-white rounded text-xs font-mono transition font-medium shadow-xs cursor-pointer"
                    >
                      <i className={isRunning ? "ri-loader-4-line animate-spin" : "ri-play-fill"}></i>
                      <span>{isRunning ? "Running..." : "Run Code"}</span>
                    </button>
                    <span className="text-[11px] text-[#A8AFB9] font-mono hidden sm:inline">Ctrl + Enter</span>
                  </div>
                </div>

                {/* Editor Content Area with Line Numbers & Syntax Highlighting */}
                <div className="p-4 font-mono text-xs overflow-x-auto relative">
                  {/* Remote Cursor Simulated Presence */}
                  <div className="absolute top-[100px] left-[260px] pointer-events-none flex items-center">
                    <span className="w-[2px] h-4 bg-sky-400 animate-cursor-blink"></span>
                    <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-sky-500 text-black font-semibold">
                      Elena (editing)
                    </span>
                  </div>

                  {activeTab === 'index.js' ? (
                    <div className="space-y-1 leading-relaxed">
                      <div className="flex"><span className="w-8 text-white/20 select-none">1</span><span className="text-[#E98B70] font-semibold">import</span> <span className="text-[#F4F4F5]">&#123; createEngine, syncPeers &#125;</span> <span className="text-[#E98B70] font-semibold">from</span> <span className="text-[#8FC99B]">'@codelab/runtime'</span>;</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">2</span><span className="text-white/40">// Distributed collaborative room workspace</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">3</span><span className="text-[#E98B70] font-semibold">const</span> <span className="text-sky-300">engine</span> = <span className="text-amber-300">createEngine</span>(&#123; <span className="text-[#A8AFB9]">room:</span> <span className="text-[#8FC99B]">'neural-matrix-sync'</span> &#125;);</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">4</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">5</span><span className="text-[#E98B70] font-semibold">export async function</span> <span className="text-amber-300">calculatePeerMetrics</span>() &#123;</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">6</span><span className="pl-4 text-[#E98B70] font-semibold">const</span> <span className="text-sky-300">matrix</span> = <span className="text-[#E98B70] font-semibold">await</span> <span className="text-sky-300">engine</span>.<span className="text-amber-300">fetchWeightLayers</span>();</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">7</span><span className="pl-4 text-sky-300">console</span>.<span className="text-amber-300">log</span>(<span className="text-[#8FC99B]">"🚀 Synchronized tensor nodes:"</span>, <span className="text-sky-300">matrix</span>.<span className="text-[#F4F4F5]">length</span>);</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">8</span><span className="pl-4 text-[#E98B70] font-semibold">return</span> <span className="text-sky-300">matrix</span>.<span className="text-amber-300">map</span>(<span className="text-[#F4F4F5]">layer</span> =&gt; <span className="text-[#F4F4F5]">layer</span>.<span className="text-amber-300">interpolate</span>());</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">9</span>&#125;</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">10</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">11</span><span className="text-white/40">// Auto-execution triggers on real-time room sync</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">12</span><span className="text-amber-300">calculatePeerMetrics</span>().<span className="text-amber-300">then</span>(<span className="text-sky-300">res</span> =&gt; &#123;</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">13</span><span className="pl-4 text-sky-300">console</span>.<span className="text-amber-300">log</span>(<span className="text-[#8FC99B]">"✔ Zero-latency sync active across 4 nodes."</span>);</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">14</span>&#125;);</div>
                    </div>
                  ) : (
                    <div className="space-y-1 leading-relaxed">
                      <div className="flex"><span className="w-8 text-white/20 select-none">1</span><span className="text-[#E98B70] font-semibold">import</span> <span className="text-[#F4F4F5]">React, &#123; useState &#125;</span> <span className="text-[#E98B70] font-semibold">from</span> <span className="text-[#8FC99B]">'react'</span>;</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">2</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">3</span><span className="text-[#E98B70] font-semibold">export default function</span> <span className="text-amber-300">CollaborativeCanvas</span>() &#123;</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">4</span><span className="pl-4 text-[#E98B70] font-semibold">const</span> [<span className="text-sky-300">activePeer</span>, <span className="text-amber-300">setActivePeer</span>] = <span className="text-amber-300">useState</span>(<span className="text-[#8FC99B]">'Elena'</span>);</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">5</span><span className="pl-4 text-[#E98B70] font-semibold">return</span> (</div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">6</span><span className="pl-8 text-sky-300">&lt;div</span> <span className="text-[#A99BE8]">className</span>=<span className="text-[#8FC99B]">"grid-canvas"</span><span className="text-sky-300">&gt;</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">7</span><span className="pl-12 text-[#A8AFB9]">&#123;/* Live reactive state broadcast */&#125;</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">8</span><span className="pl-8 text-sky-300">&lt;/div&gt;</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">9</span><span className="pl-4">);</span></div>
                      <div className="flex"><span className="w-8 text-white/20 select-none">10</span>&#125;</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Integrated Development Tools Panel (PRD 5.1 & 8.1) */}
              <div className="border-t border-white/[0.08] bg-[#171B21]">
                <div className="h-8 px-3 border-b border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#A8AFB9]">
                  <div className="flex items-center gap-3">
                    <span className="text-[#F4F4F5] font-medium flex items-center gap-1.5 border-b border-[#E98B70] pb-0.5">
                      <i className="ri-terminal-box-line text-[#E98B70]"></i>
                      <span>Terminal</span>
                    </span>
                    <span className="hover:text-[#F4F4F5] cursor-pointer">Problems</span>
                    <span className="hover:text-[#F4F4F5] cursor-pointer">Output</span>
                    <span className="hover:text-[#F4F4F5] cursor-pointer">Debug Console</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="text-white/40">In-Browser WebContainers</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8FC99B]"></span>
                  </div>
                </div>

                <div className="p-3 font-mono text-xs max-h-32 overflow-y-auto space-y-1">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-white/30 select-none text-[10px]">{i + 1}</span>
                      <span
                        className={
                          log.type === 'success'
                            ? 'text-[#8FC99B]'
                            : log.type === 'info'
                            ? 'text-sky-400'
                            : log.type === 'log'
                            ? 'text-[#A99BE8]'
                            : 'text-[#F4F4F5]'
                        }
                      >
                        {log.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Panel 3: Right Side AI Assistant (PRD 5.1 & 6.6) */}
            <div className="col-span-12 lg:col-span-3 bg-[#202630] flex flex-col justify-between">
              
              {/* Header Tabs: AI Assistant / Team Chat */}
              <div>
                <div className="h-9 border-b border-white/[0.08] flex items-center px-2 text-xs font-medium bg-[#292F39]">
                  <button
                    onClick={() => setRightPanelTab('ai')}
                    className={`flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 rounded transition ${
                      rightPanelTab === 'ai'
                        ? 'bg-[#202630] text-[#A99BE8] font-semibold border-b-2 border-[#A99BE8]'
                        : 'text-[#A8AFB9] hover:text-[#F4F4F5]'
                    }`}
                  >
                    <i className="ri-sparkling-fill text-[#A99BE8]"></i>
                    <span>AI Assistant</span>
                  </button>

                  <button
                    onClick={() => setRightPanelTab('chat')}
                    className={`flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 rounded transition ${
                      rightPanelTab === 'chat'
                        ? 'bg-[#202630] text-sky-300 font-semibold border-b-2 border-sky-400'
                        : 'text-[#A8AFB9] hover:text-[#F4F4F5]'
                    }`}
                  >
                    <i className="ri-chat-3-line text-sky-400"></i>
                    <span>Team Chat</span>
                  </button>
                </div>

                {/* Right Panel Content */}
                <div className="p-3">
                  {rightPanelTab === 'ai' ? (
                    <div className="space-y-3">
                      <div className="p-2.5 rounded-lg bg-[#292F39] border border-white/[0.06] text-xs">
                        <div className="flex items-center gap-1.5 text-[#A99BE8] font-medium mb-1">
                          <i className="ri-user-line text-[11px]"></i>
                          <span>Alex requested:</span>
                        </div>
                        <p className="text-[#F4F4F5] text-[11px] leading-relaxed">
                          {aiPrompts[0].text}
                        </p>
                      </div>

                      {/* AI Code Response with Explicit Apply / Reject Controls (PRD 6.6) */}
                      <div className="p-2.5 rounded-lg bg-[#292F39] border border-[#A99BE8]/30 text-xs">
                        <div className="flex items-center justify-between text-[#A99BE8] font-medium mb-1.5">
                          <span className="flex items-center gap-1 text-[11px]">
                            <i className="ri-robot-2-line"></i>
                            <span>CodeLab AI (Groq)</span>
                          </span>
                          <span className="text-[10px] text-[#8FC99B] bg-[#8FC99B]/15 px-1.5 py-0.5 rounded font-mono">Suggested Fix</span>
                        </div>
                        <p className="text-[#A8AFB9] text-[11px] mb-2">{aiPrompts[1].text}</p>
                        
                        <div className="p-2 bg-[#171B21] rounded border border-white/10 font-mono text-[10px] text-[#A99BE8] overflow-x-auto mb-2">
                          {aiPrompts[1].code}
                        </div>

                        {/* Apply & Reject Workflow (PRD 6.6) */}
                        <div className="flex items-center gap-2 pt-1 border-t border-white/[0.06]">
                          <button
                            onClick={() => {
                              alert("AI suggestion applied to file!");
                            }}
                            className="flex-1 py-1 px-2 bg-[#E98B70] hover:bg-[#D77A5F] text-white rounded text-[11px] font-medium transition text-center shadow-xs cursor-pointer flex items-center justify-center gap-1"
                          >
                            <i className="ri-check-line"></i>
                            <span>Apply Code</span>
                          </button>
                          <button
                            onClick={() => {
                              alert("AI suggestion rejected.");
                            }}
                            className="py-1 px-2.5 bg-white/5 hover:bg-white/10 text-[#A8AFB9] hover:text-white rounded text-[11px] transition cursor-pointer"
                            title="Reject changes"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5 text-xs">
                      <div className="p-2 rounded bg-[#292F39]">
                        <div className="flex items-center justify-between text-[11px] text-sky-300 font-medium mb-0.5">
                          <span>Elena</span>
                          <span className="text-[10px] text-white/30">12:34</span>
                        </div>
                        <p className="text-[#F4F4F5] text-[11px]">I added the canvas resize handler! Check lines 8-14.</p>
                      </div>

                      <div className="p-2 rounded bg-[#E98B70]/15 border border-[#E98B70]/30">
                        <div className="flex items-center justify-between text-[11px] text-[#E98B70] font-medium mb-0.5">
                          <span>Alex (You)</span>
                          <span className="text-[10px] text-white/30">12:35</span>
                        </div>
                        <p className="text-[#F4F4F5] text-[11px]">Reviewed! Applying the Groq AI suggestion now.</p>
                      </div>

                      <div className="p-2 rounded bg-[#292F39]">
                        <div className="flex items-center justify-between text-[11px] text-[#8FC99B] font-medium mb-0.5">
                          <span>Marcus</span>
                          <span className="text-[10px] text-white/30">12:36</span>
                        </div>
                        <p className="text-[#F4F4F5] text-[11px]">Terminal execution passed exit code 0 🚀</p>
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] text-[#A8AFB9] italic">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E98B70] animate-pulse"></span>
                        <span>Sofia is typing in room chat...</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Chat / AI prompt quick bar */}
              <div className="p-2.5 border-t border-white/[0.08] bg-[#292F39]">
                <div className="relative">
                  <input
                    type="text"
                    readOnly
                    value={rightPanelTab === 'ai' ? "Ask AI: Explain this function..." : "Message team members..."}
                    className="w-full bg-[#171B21] text-xs text-[#F4F4F5] px-3 py-2 rounded-lg border border-white/10 outline-none pr-8 cursor-pointer placeholder:text-white/40"
                    onClick={() => {
                      window.location.href = '/workspace';
                    }}
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#E98B70] text-xs">
                    <i className="ri-corner-down-left-line"></i>
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
