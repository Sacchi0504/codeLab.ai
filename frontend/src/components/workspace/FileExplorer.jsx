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
      return <i className="ri-reactjs-line text-[#A99BE8]"></i>;
    }
    if (fileName.endsWith('.css')) {
      return <i className="ri-css3-line text-blue-400"></i>;
    }
    if (fileName.endsWith('.json')) {
      return <i className="ri-braces-line text-yellow-400"></i>;
    }
    if (fileName.endsWith('.md')) {
      return <i className="ri-markdown-line text-[#E98B70]"></i>;
    }
    return <i className="ri-file-code-line text-[#A8AFB9]"></i>;
  };

  return (
    <aside className="w-60 bg-[#202630] border-r border-[#292F39] flex flex-col justify-between select-none h-full overflow-hidden text-xs font-sans">
      
      {/* Upper Area: Project Files Tree */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* Explorer Header with Actions */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#A8AFB9] mb-3 px-1">
          <span>Files</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setIsCreatingFile(true);
                setIsCreatingFolder(false);
              }}
              title="New File"
              className="p-1 rounded hover:bg-[#292F39] hover:text-[#F4F4F5] transition text-[#A8AFB9]"
            >
              <i className="ri-file-add-line"></i>
            </button>
            <button
              onClick={() => {
                setIsCreatingFolder(true);
                setIsCreatingFile(false);
              }}
              title="New Folder"
              className="p-1 rounded hover:bg-[#292F39] hover:text-[#F4F4F5] transition text-[#A8AFB9]"
            >
              <i className="ri-folder-add-line"></i>
            </button>
          </div>
        </div>

        {/* New File Inline Input */}
        {isCreatingFile && (
          <form onSubmit={handleCreateFileSubmit} className="mb-2">
            <div className="flex items-center gap-1 bg-[#171B21] border border-[#E98B70] rounded px-2 py-1">
              <i className="ri-file-line text-[#E98B70] text-xs"></i>
              <input
                type="text"
                autoFocus
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                placeholder="name.js"
                className="w-full bg-transparent text-xs text-[#F4F4F5] outline-none font-mono"
              />
              <button type="submit" className="text-[#8FC99B] hover:text-emerald-300">
                <i className="ri-check-line"></i>
              </button>
              <button
                type="button"
                onClick={() => setIsCreatingFile(false)}
                className="text-[#A8AFB9] hover:text-[#F4F4F5]"
              >
                <i className="ri-close-line"></i>
              </button>
            </div>
          </form>
        )}

        {/* New Folder Inline Simulation */}
        {isCreatingFolder && (
          <div className="mb-2">
            <div className="flex items-center gap-1 bg-[#171B21] border border-[#A99BE8] rounded px-2 py-1">
              <i className="ri-folder-line text-[#A99BE8] text-xs"></i>
              <input
                type="text"
                autoFocus
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="components"
                className="w-full bg-transparent text-xs text-[#F4F4F5] outline-none font-mono"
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
                className="text-[#8FC99B] hover:text-emerald-300"
              >
                <i className="ri-check-line"></i>
              </button>
              <button
                type="button"
                onClick={() => setIsCreatingFolder(false)}
                className="text-[#A8AFB9] hover:text-[#F4F4F5]"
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
                    ? 'bg-[#292F39] text-[#F4F4F5] font-medium border-l-2 border-[#E98B70]'
                    : 'text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39]/50'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {getFileIcon(fileName)}
                  <span className="truncate">{fileName}</span>
                </div>

                {/* Peer cursor activity badge on this file */}
                {activePeers.some(p => p.activeFile === fileName) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8FC99B]" title="Peers currently viewing/editing this file"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lower Area: Room Members & Presence Indicators */}
      <div className="p-3 border-t border-[#292F39] bg-[#171B21]">
        <div
          onClick={() => setCollapsedMembers(!collapsedMembers)}
          className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#A8AFB9] mb-2 px-1 cursor-pointer hover:text-[#F4F4F5] transition"
        >
          <div className="flex items-center gap-1.5">
            <span>Room Members</span>
            <span className="text-[10px] px-1 rounded bg-[#292F39] text-[#E98B70]">
              {(activePeers || []).length}
            </span>
          </div>
          <i className={collapsedMembers ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"}></i>
        </div>

        {!collapsedMembers && (
          <div className="space-y-2 max-h-44 overflow-y-auto">
            {(activePeers || []).map((peer, idx) => (
              <div
                key={peer.userId || peer._id || idx}
                className="flex items-center gap-2 p-1.5 rounded-lg bg-[#202630] hover:bg-[#292F39] transition"
              >
                <div className="relative">
                  <img
                    className="w-6 h-6 rounded-full object-cover"
                    src={peer.avatarUrl || peer.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${peer.email || idx}`}
                    alt="Member"
                  />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ring-1 ring-[#171B21]"
                    style={{ backgroundColor: peer.color || '#8FC99B' }}
                  ></span>
                </div>

                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-medium text-[#F4F4F5] truncate leading-none">
                      {peer.displayName || peer.name || peer.email?.split('@')[0]}
                    </p>
                    <span className="text-[9px] font-mono text-[#E98B70]">
                      {peer.role || 'Peer'}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#A8AFB9] font-mono truncate mt-0.5">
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
