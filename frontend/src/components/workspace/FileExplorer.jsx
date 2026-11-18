import React, { useState } from 'react';
import { useToast } from '../../context/toast.context';

export default function FileExplorer({
  files,
  activeFileName,
  onSelectFile,
  onCreateFile,
  activePeers
}) {
  const { showToast } = useToast();
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [collapsedMembers, setCollapsedMembers] = useState(false);

  const handleCreateFileSubmit = (e) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    const name = newFileName.trim();
    if (files[name]) {
      showToast(`File ${name} already exists!`, 'error');
      return;
    }
    onCreateFile(name);
    setNewFileName('');
    setIsCreatingFile(false);
    showToast(`Created ${name}`, 'success');
  };

  const getFileIcon = (fileName) => {
    if (fileName.endsWith('.js') || fileName.endsWith('.mjs')) {
      return <i className="ri-javascript-line text-amber-400"></i>;
    }
    if (fileName.endsWith('.jsx') || fileName.endsWith('.tsx')) {
      return <i className="ri-reactjs-line text-sky-400"></i>;
    }
    if (fileName.endsWith('.css')) {
      return <i className="ri-css3-line text-blue-400"></i>;
    }
    if (fileName.endsWith('.json')) {
      return <i className="ri-braces-line text-yellow-400"></i>;
    }
    if (fileName.endsWith('.md')) {
      return <i className="ri-markdown-line text-purple-400"></i>;
    }
    return <i className="ri-file-code-line text-white/50"></i>;
  };

  return (
    <aside className="w-60 bg-[#0C0C0F] border-r border-white/[0.08] flex flex-col justify-between select-none h-full overflow-hidden text-xs">
      
      {/* Upper Area: Project Files Tree */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* Explorer Header with Actions */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/40 mb-3 px-1">
          <span>Files</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setIsCreatingFile(true);
                setIsCreatingFolder(false);
              }}
              title="New File"
              className="p-1 rounded hover:bg-white/10 hover:text-white transition"
            >
              <i className="ri-file-add-line"></i>
            </button>
            <button
              onClick={() => {
                setIsCreatingFolder(true);
                setIsCreatingFile(false);
              }}
              title="New Folder"
              className="p-1 rounded hover:bg-white/10 hover:text-white transition"
            >
              <i className="ri-folder-add-line"></i>
            </button>
          </div>
        </div>

        {/* New File Inline Input */}
        {isCreatingFile && (
          <form onSubmit={handleCreateFileSubmit} className="mb-2">
            <div className="flex items-center gap-1 bg-[#151519] border border-purple-500 rounded px-2 py-1">
              <i className="ri-file-line text-purple-400 text-xs"></i>
              <input
                type="text"
                autoFocus
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                placeholder="name.js"
                className="w-full bg-transparent text-xs text-white outline-none font-mono"
              />
              <button type="submit" className="text-emerald-400 hover:text-emerald-300">
                <i className="ri-check-line"></i>
              </button>
              <button
                type="button"
                onClick={() => setIsCreatingFile(false)}
                className="text-white/40 hover:text-white"
              >
                <i className="ri-close-line"></i>
              </button>
            </div>
          </form>
        )}

        {/* New Folder Inline Simulation */}
        {isCreatingFolder && (
          <div className="mb-2">
            <div className="flex items-center gap-1 bg-[#151519] border border-sky-500 rounded px-2 py-1">
              <i className="ri-folder-line text-sky-400 text-xs"></i>
              <input
                type="text"
                autoFocus
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="components"
                className="w-full bg-transparent text-xs text-white outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => {
                  if (newFolderName.trim()) {
                    showToast(`Folder "${newFolderName}" created`, 'success');
                    setNewFolderName('');
                    setIsCreatingFolder(false);
                  }
                }}
                className="text-emerald-400 hover:text-emerald-300"
              >
                <i className="ri-check-line"></i>
              </button>
              <button
                type="button"
                onClick={() => setIsCreatingFolder(false)}
                className="text-white/40 hover:text-white"
              >
                <i className="ri-close-line"></i>
              </button>
            </div>
          </div>
        )}

        {/* File Tree List */}
        <div className="space-y-0.5 font-mono">
          {Object.keys(files).map((fileName) => {
            const isActive = fileName === activeFileName;
            return (
              <button
                key={fileName}
                onClick={() => onSelectFile(fileName)}
                className={`w-full text-left px-2.5 py-1.5 rounded flex items-center justify-between group transition ${
                  isActive
                    ? 'bg-purple-600/15 text-purple-300 font-medium'
                    : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {getFileIcon(fileName)}
                  <span className="truncate">{fileName}</span>
                </div>

                {/* Peer cursor activity badge on this file */}
                {activePeers.some(p => p.activeFile === fileName) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" title="Peers currently viewing/editing this file"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lower Area: Room Members & Presence Indicators */}
      <div className="p-3 border-t border-white/[0.08] bg-[#0A0A0D]">
        <div
          onClick={() => setCollapsedMembers(!collapsedMembers)}
          className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/40 mb-2 px-1 cursor-pointer hover:text-white/70 transition"
        >
          <div className="flex items-center gap-1.5">
            <span>Room Members</span>
            <span className="text-[10px] px-1 rounded bg-white/5 text-purple-300">
              {(activePeers || []).length}
            </span>
          </div>
          <i className={collapsedMembers ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"}></i>
        </div>

        {!collapsedMembers && (
          <div className="space-y-2 max-h-44 overflow-y-auto">
            {(activePeers || []).map((peer, idx) => (
              <div
                key={peer._id || idx}
                className="flex items-center gap-2 p-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition"
              >
                <div className="relative">
                  <img
                    className="w-6 h-6 rounded-full object-cover"
                    src={peer.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${peer.email || idx}`}
                    alt="Member"
                  />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ring-1 ring-[#0A0A0D]"
                    style={{ backgroundColor: peer.color || '#34D399' }}
                  ></span>
                </div>

                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-medium text-white truncate leading-none">
                      {peer.name || peer.email?.split('@')[0]}
                    </p>
                    <span className="text-[9px] font-mono text-purple-300">
                      {peer.role || 'Peer'}
                    </span>
                  </div>
                  <p className="text-[10px] text-white/40 font-mono truncate mt-0.5">
                    {peer.activeFile ? `editing ${peer.activeFile}` : 'active'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </aside>
  );
}
