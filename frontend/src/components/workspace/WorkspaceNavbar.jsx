import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/toast.context';

export default function WorkspaceNavbar({
  room,
  activePeers,
  onOpenInvite,
  onOpenSettings,
  onRunCode,
  isRunning,
  activeTheme,
  setActiveTheme,
  toggleBottomPanel,
  bottomPanelOpen
}) {
  const { showToast } = useToast();
  const [copiedId, setCopiedId] = useState(false);

  const copyRoomId = () => {
    navigator.clipboard.writeText(room?._id || 'lab-neural-sync');
    setCopiedId(true);
    showToast('Room ID copied to clipboard!', 'info');
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <header className="h-13 bg-[#0C0C0F] border-b border-white/[0.08] px-4 flex items-center justify-between select-none z-30">
      
      {/* Left: Brand Logo & Room Identity */}
      <div className="flex items-center gap-3">
        {/* Back to Dashboard */}
        <Link
          to="/dashboard"
          title="Return to Dashboard"
          className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition flex items-center justify-center"
        >
          <i className="ri-arrow-left-s-line text-lg"></i>
        </Link>

        {/* Brand Icon */}
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 p-[1px] hidden sm:block">
          <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
              <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
            </svg>
          </div>
        </div>

        {/* Room Name & ID */}
        <div className="flex items-center gap-2">
          <h1 className="text-sm font-semibold text-white tracking-tight truncate max-w-[180px] sm:max-w-xs">
            {room?.name || 'Neural Engine Real-time Visualizer'}
          </h1>

          <button
            onClick={copyRoomId}
            title="Click to copy Room ID"
            className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition"
          >
            <span>{room?._id || 'room-alpha-neural'}</span>
            <i className={copiedId ? "ri-check-line text-emerald-400" : "ri-file-copy-line"}></i>
          </button>
        </div>

        {/* Connection status indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Live • {(activePeers || []).length} connected</span>
        </div>
      </div>

      {/* Center: Run Action & Terminal Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={onRunCode}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 active:scale-95 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-medium transition shadow-sm"
        >
          <i className={isRunning ? "ri-loader-4-line animate-spin text-sm" : "ri-play-fill text-sm"}></i>
          <span>{isRunning ? "Running..." : "Run Code"}</span>
          <span className="text-[10px] text-emerald-400/50 hidden sm:inline ml-1 font-sans">[Ctrl + Enter]</span>
        </button>

        <button
          onClick={toggleBottomPanel}
          title="Toggle Terminal Panel"
          className={`p-1.5 rounded-lg text-xs font-mono transition border ${
            bottomPanelOpen 
              ? 'bg-purple-600/15 text-purple-300 border-purple-500/30' 
              : 'text-white/50 hover:text-white bg-white/5 border-transparent'
          }`}
        >
          <i className="ri-terminal-box-line text-base"></i>
        </button>
      </div>

      {/* Right: Peers, Invite, Theme & Exit */}
      <div className="flex items-center gap-3">
        {/* Active Member Avatars */}
        <div className="hidden sm:flex items-center -space-x-2 overflow-hidden">
          {(activePeers || []).map((peer, idx) => (
            <div key={peer._id || idx} className="relative group">
              <img
                className="inline-block h-6 w-6 rounded-full ring-2 ring-[#0C0C0F] object-cover"
                src={peer.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${peer.email || idx}`}
                alt={peer.name || 'Peer'}
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-[#0C0C0F]"></span>
              {/* Tooltip */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block z-50 px-2 py-1 bg-black/90 text-[10px] text-white rounded whitespace-nowrap shadow-xl border border-white/10 font-mono">
                {peer.name || peer.email} ({peer.role || 'Member'})
              </div>
            </div>
          ))}
        </div>

        {/* Invite Button */}
        <button
          onClick={onOpenInvite}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium shadow-md shadow-purple-600/20 transition active:scale-95"
        >
          <i className="ri-user-add-line"></i>
          <span className="hidden sm:inline">Invite</span>
        </button>

        {/* Theme Selector */}
        <div className="hidden md:flex items-center">
          <select
            value={activeTheme}
            onChange={(e) => setActiveTheme(e.target.value)}
            className="bg-[#151519] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white/70 outline-none font-mono"
          >
            <option value="deep-dark">Theme: Deep Dark</option>
            <option value="cyber-violet">Theme: Cyber Violet</option>
            <option value="tokyo-night">Theme: Tokyo Night</option>
          </select>
        </div>

        {/* Settings button */}
        <button
          onClick={onOpenSettings}
          title="Room Preferences"
          className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition"
        >
          <i className="ri-settings-4-line text-base"></i>
        </button>

        {/* Exit Room button */}
        <Link
          to="/dashboard"
          title="Exit Room"
          className="p-1.5 rounded-lg text-white/40 hover:text-rose-400 hover:bg-white/5 transition"
        >
          <i className="ri-logout-box-r-line text-base"></i>
        </Link>
      </div>

    </header>
  );
}
