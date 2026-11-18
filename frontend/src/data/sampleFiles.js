export const DEFAULT_FILES = {
  'index.js': {
    name: 'index.js',
    language: 'javascript',
    content: `// ==========================================
// CodeLab AI — Real-time Execution Engine
// Run with: Click 'Run Code' or [Ctrl + Enter]
// ==========================================

console.log("🚀 Initializing CodeLab AI runtime sandbox...");

// Simulated distributed matrix computation
function calculatePeerMetrics(peers) {
  return peers.map(peer => {
    const latency = Math.floor(Math.random() * 25) + 8;
    const throughput = (Math.random() * 100 + 450).toFixed(1);
    return {
      peerId: peer.id,
      name: peer.name,
      status: 'active',
      latencyMs: latency,
      throughputMbps: throughput,
      syncedAt: new Date().toLocaleTimeString()
    };
  });
}

const activePeers = [
  { id: 'usr-01', name: 'Alex Chen (Host)' },
  { id: 'usr-02', name: 'Elena Rostova (Frontend)' },
  { id: 'usr-03', name: 'Marcus Brody (AI Ops)' },
  { id: 'usr-04', name: 'Sofia Silva (Backend)' }
];

console.log("📡 Connected Room Participants:");
console.table(calculatePeerMetrics(activePeers));

// Async task demonstration
async function executeCollaborativeSync() {
  console.log("⏳ Syncing virtual AST across nodes...");
  await new Promise(res => setTimeout(res, 400));
  console.log("✅ Virtual File Tree compiled with zero conflicts!");
  return { status: 200, message: "CodeLab Room synchronized successfully" };
}

executeCollaborativeSync().then(result => {
  console.log("✨ Execution Result:", JSON.stringify(result, null, 2));
});
`
  },

  'App.jsx': {
    name: 'App.jsx',
    language: 'javascript',
    content: `import React, { useState, useEffect } from 'react';

export default function App() {
  const [counter, setCounter] = useState(42);
  const [pulse, setPulse] = useState(false);

  const increment = () => {
    setCounter(prev => prev + 1);
    setPulse(true);
    setTimeout(() => setPulse(false), 300);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[280px] p-6 bg-[#111114] border border-white/10 rounded-xl text-white">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <h2 className="text-lg font-semibold tracking-tight text-white/90">CodeLab Live Component</h2>
      </div>

      <div className={\`text-5xl font-mono font-bold my-4 transition-transform duration-300 \${pulse ? 'scale-125 text-purple-400' : 'text-white'}\`}>
        {counter}
      </div>

      <p className="text-xs text-white/50 mb-6 font-mono">
        Synchronized across 4 active peer connections
      </p>

      <div className="flex gap-3">
        <button 
          onClick={increment}
          className="px-4 py-2 text-sm font-medium bg-purple-600 hover:bg-purple-500 active:scale-95 transition rounded-lg shadow-lg shadow-purple-600/30"
        >
          Increment State (+1)
        </button>
        <button 
          onClick={() => setCounter(0)}
          className="px-4 py-2 text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition rounded-lg"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
`
  },

  'styles.css': {
    name: 'styles.css',
    language: 'css',
    content: `/* CodeLab Room Design System Styles */
:root {
  --editor-bg: #09090B;
  --accent-violet: #8B5CF6;
  --accent-cyan: #38BDF8;
}

.peer-cursor-alex {
  border-left: 2px solid #8B5CF6;
  background-color: rgba(139, 92, 246, 0.15);
}

.peer-cursor-elena {
  border-left: 2px solid #38BDF8;
  background-color: rgba(56, 189, 248, 0.15);
}

.code-stream-glow {
  filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.4));
}
`
  },

  'package.json': {
    name: 'package.json',
    language: 'json',
    content: `{
  "name": "codelab-collaborative-workspace",
  "version": "2.4.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "vite",
    "test": "vitest run"
  },
  "dependencies": {
    "@codelab/runtime": "^2.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
`
  },

  'README.md': {
    name: 'README.md',
    language: 'markdown',
    content: `# 🚀 Welcome to CodeLab AI Collaborative Room

This is your isolated, real-time shared workspace.

### Key Capabilities:
- **Instant AI Assistant:** Ask AI in the right panel to write, refactor, or test code.
- **Synchronized Cursors:** See Elena, Marcus, and Sofia's edits in real time.
- **Safe In-Browser Execution:** Click **Run Code** [Ctrl + Enter] to execute JavaScript immediately.
- **Invite Link:** Share the room link at the top to let teammates join seamlessly.
`
  }
};
