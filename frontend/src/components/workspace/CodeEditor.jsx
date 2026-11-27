import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/toast.context';

export default function CodeEditor({
  activeFile,
  fileContent,
  onChangeContent,
  openTabs,
  onCloseTab,
  onSelectTab,
  activePeers
}) {
  const { showToast } = useToast();
  const [saveStatus, setSaveStatus] = useState('Saved');
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  useEffect(() => {
    if (activeFile?.endsWith('.jsx') || activeFile?.endsWith('.js')) {
      setSelectedLanguage('javascript');
    } else if (activeFile?.endsWith('.ts') || activeFile?.endsWith('.tsx')) {
      setSelectedLanguage('typescript');
    } else if (activeFile?.endsWith('.css')) {
      setSelectedLanguage('css');
    } else if (activeFile?.endsWith('.json')) {
      setSelectedLanguage('json');
    } else if (activeFile?.endsWith('.md')) {
      setSelectedLanguage('markdown');
    }
  }, [activeFile]);

  const handleTextChange = (e) => {
    setSaveStatus('Saving...');
    onChangeContent(e.target.value);
    setTimeout(() => {
      setSaveStatus('Saved');
    }, 400);
  };

  const handleCursorMove = (e) => {
    const textarea = e.target;
    const textBeforeCursor = textarea.value.substring(0, textarea.selectionStart);
    const lines = textBeforeCursor.split('\n');
    const currentLine = lines.length;
    const currentCol = lines[lines.length - 1].length + 1;
    setCursorPos({ line: currentLine, col: currentCol });
  };

  const copyEntireCode = () => {
    navigator.clipboard.writeText(fileContent || '');
    showToast(`Copied ${activeFile} code to clipboard!`, 'info');
  };

  const formatCode = () => {
    try {
      if (activeFile.endsWith('.json')) {
        const parsed = JSON.parse(fileContent);
        onChangeContent(JSON.stringify(parsed, null, 2));
      } else {
        const cleaned = fileContent
          .split('\n')
          .map(line => line.trimEnd())
          .join('\n');
        onChangeContent(cleaned);
      }
      showToast('Code formatted', 'success');
    } catch {
      showToast('Could not auto-format this syntax', 'error');
    }
  };

  // Generate line numbers array
  const lines = (fileContent || '').split('\n');

  // Remote peer cursors
  const remotePeersInThisFile = (activePeers || []).filter(
    p => p.activeFile === activeFile && p.cursor
  );

  return (
    <div className="flex-1 flex flex-col bg-[#171B21] h-full overflow-hidden select-text border-r border-[#292F39]">
      
      {/* Top File Tab Bar */}
      <div className="h-9 bg-[#202630] border-b border-[#292F39] flex items-center justify-between px-2 select-none">
        
        {/* Opened File Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-[80%] scrollbar-none font-mono text-xs">
          {openTabs.map((tabName) => {
            const isActive = tabName === activeFile;
            return (
              <div
                key={tabName}
                onClick={() => onSelectTab(tabName)}
                className={`group flex items-center gap-2 px-3 py-1.5 rounded-t text-xs cursor-pointer transition ${
                  isActive
                    ? 'bg-[#171B21] text-[#F4F4F5] border-t-2 border-[#E98B70] font-medium'
                    : 'text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39]'
                }`}
              >
                <span>{tabName}</span>
                {openTabs.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseTab(tabName);
                    }}
                    className="opacity-0 group-hover:opacity-100 hover:text-rose-400 p-0.5 rounded transition"
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Editor Utility Actions */}
        <div className="flex items-center gap-2 text-xs">
          {/* Save Status Indicator */}
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#A8AFB9]">
            <span className={`w-1.5 h-1.5 rounded-full ${
              saveStatus === 'Saved' ? 'bg-[#8FC99B]' : 'bg-[#E98B70] animate-pulse'
            }`}></span>
            <span>{saveStatus}</span>
          </div>

          {/* Language Selector */}
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-[#292F39] border border-white/10 rounded px-2 py-0.5 text-[11px] text-[#A8AFB9] outline-none font-mono"
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="css">CSS</option>
            <option value="json">JSON</option>
            <option value="markdown">Markdown</option>
          </select>

          {/* Format Code */}
          <button
            onClick={formatCode}
            title="Format Code"
            className="p-1 rounded text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39] transition"
          >
            <i className="ri-align-left text-sm"></i>
          </button>

          {/* Copy Code */}
          <button
            onClick={copyEntireCode}
            title="Copy Code"
            className="p-1 rounded text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39] transition"
          >
            <i className="ri-file-copy-line text-sm"></i>
          </button>
        </div>

      </div>

      {/* Editor Body: Line Numbers + Text Area */}
      <div className="flex-1 flex overflow-hidden relative font-mono text-xs">
        
        {/* Line Numbers Column */}
        <div className="w-12 bg-[#171B21] border-r border-[#292F39] select-none text-right pr-3 pt-3 text-[#66636A] font-mono text-xs space-y-0 leading-5">
          {lines.map((_, index) => (
            <div key={index} className="h-5">
              {index + 1}
            </div>
          ))}
        </div>

        {/* Textarea Editor Area with syntax feel */}
        <div className="flex-1 relative h-full overflow-auto bg-[#171B21]">
          
          {/* Simulated collaborative remote cursors overlays */}
          {remotePeersInThisFile.map((peer, idx) => {
            const topPx = (peer.cursor.line - 1) * 20 + 12;
            const leftPx = peer.cursor.col * 7.5 + 16;
            return (
              <div
                key={idx}
                className="absolute z-10 pointer-events-none flex items-start"
                style={{ top: `${topPx}px`, left: `${leftPx}px` }}
              >
                <span
                  className="w-[2px] h-4 animate-cursor-blink"
                  style={{ backgroundColor: peer.color || '#8FC99B' }}
                ></span>
                <span
                  className="ml-0.5 px-1 py-0.2 rounded text-[9px] font-semibold text-black leading-none shadow"
                  style={{ backgroundColor: peer.color || '#8FC99B' }}
                >
                  {peer.name || 'Peer'}
                </span>
              </div>
            );
          })}

          <textarea
            value={fileContent || ''}
            onChange={handleTextChange}
            onKeyUp={handleCursorMove}
            onClick={handleCursorMove}
            spellCheck="false"
            className="w-full h-full bg-transparent text-[#F4F4F5] p-3 outline-none resize-none font-mono text-xs leading-5 whitespace-pre selection:bg-[#E98B70]/30 selection:text-white"
          />
        </div>

      </div>

      {/* Editor Status Bar */}
      <div className="h-6 bg-[#202630] border-t border-[#292F39] px-3 flex items-center justify-between text-[11px] font-mono text-[#A8AFB9] select-none">
        <div className="flex items-center gap-4">
          <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
          <span>UTF-8</span>
          <span>Spaces: 2</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#E98B70] font-medium">{activeFile}</span>
          <span>•</span>
          <span>CodeLab AI Workspace</span>
        </div>
      </div>

    </div>
  );
}
