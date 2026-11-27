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
    navigator.clipboard.writeText(room?.roomId || room?._id || 'lab-workspace');
    setCopiedId(true);
    showToast('Room ID copied to clipboard!', 'info');
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <header className="h-13 bg-[#202630] border-b border-[#292F39] px-4 flex items-center justify-between select-none z-30 font-sans">
      
      {/* Left: Brand Logo & Room Identity */}
      <div className="flex items-center gap-3">
        {/* Back to Dashboard */}
        <Link
          to="/dashboard"
          title="Return to Dashboard"
          className="p-1.5 rounded-lg text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39] transition flex items-center justify-center"
        >
          <i className="ri-arrow-left-s-line text-lg"></i>
        </Link>

        {/* Brand Icon */}
        <div className="w-7 h-7 rounded-lg bg-[#E98B70] flex items-center justify-center text-white hidden sm:flex">
          <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
            <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
          </svg>
        </div>

        {/* Room Name & ID */}
        <div className="flex items-center gap-2">
          <h1 className="font-heading text-sm font-bold text-[#F4F4F5] tracking-tight truncate max-w-[180px] sm:max-w-xs">
            {room?.name || 'Collaborative Coding Room'}
          </h1>

          <button
            onClick={copyRoomId}
            title="Click to copy Room ID"
            className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] bg-[#292F39] hover:bg-[#343c49] text-[#A8AFB9] hover:text-[#F4F4F5] border border-white/5 transition"
          >
            <span>{room?.roomId || room?._id || 'workspace'}</span>
            <i className={copiedId ? "ri-check-line text-[#8FC99B]" : "ri-file-copy-line"}></i>
          </button>
        </div>

        {/* Connection status indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8FC99B]/10 border border-[#8FC99B]/20 text-[#8FC99B] font-mono text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8FC99B] animate-pulse"></span>
          <span>Live • {(activePeers || []).length} connected</span>
        </div>
      </div>

      {/* Center: Run Action & Terminal Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={onRunCode}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] active:scale-95 text-white text-xs font-semibold font-sans transition shadow-md disabled:opacity-50"
        >
          <i className={isRunning ? "ri-loader-4-line animate-spin text-sm" : "ri-play-fill text-sm"}></i>
          <span>{isRunning ? "Running..." : "Run Code"}</span>
          <span className="text-[10px] text-white/70 hidden sm:inline ml-1 font-mono">[Ctrl + Enter]</span>
        </button>

        <button
          onClick={toggleBottomPanel}
          title="Toggle Terminal Panel"
          className={`p-1.5 rounded-xl text-xs font-mono transition border ${
            bottomPanelOpen 
              ? 'bg-[#292F39] text-[#E98B70] border-[#E98B70]/40' 
              : 'text-[#A8AFB9] hover:text-[#F4F4F5] bg-[#202630] border-[#292F39]'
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
            <div key={peer.userId || peer._id || idx} className="relative group">
              <img
                className="inline-block h-6 w-6 rounded-full ring-2 ring-[#202630] object-cover"
                src={peer.avatarUrl || peer.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${peer.email || idx}`}
                alt={peer.displayName || peer.name || 'Peer'}
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#8FC99B] ring-1 ring-[#202630]"></span>
              {/* Tooltip */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block z-50 px-2 py-1 bg-[#171B21] text-[10px] text-[#F4F4F5] rounded-md whitespace-nowrap shadow-xl border border-[#292F39] font-mono">
                {peer.displayName || peer.name || peer.email} ({peer.role || 'Member'})
              </div>
            </div>
          ))}
        </div>

        {/* Invite Button */}
        <button
          onClick={onOpenInvite}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#292F39] hover:bg-[#343c49] text-[#F4F4F5] text-xs font-semibold border border-white/10 transition active:scale-95"
        >
          <i className="ri-user-add-line text-[#E98B70]"></i>
          <span className="hidden sm:inline">Invite</span>
        </button>

        {/* Settings button */}
        <button
          onClick={onOpenSettings}
          title="Room Preferences"
          className="p-1.5 rounded-lg text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39] transition"
        >
          <i className="ri-settings-4-line text-base"></i>
        </button>

        {/* Exit Room button */}
        <Link
          to="/dashboard"
          title="Exit Room"
          className="p-1.5 rounded-lg text-[#A8AFB9] hover:text-rose-400 hover:bg-[#292F39] transition"
        >
          <i className="ri-logout-box-r-line text-base"></i>
        </Link>
      </div>

    </header>
  );
}
