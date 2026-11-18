import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/user.context';
import { useToast } from '../context/toast.context';
import { 
  subscribeToRoom, 
  subscribeToMembers, 
  updateMemberPresence,
  joinRoom
} from '../services/room.service';
import { 
  subscribeToFiles, 
  createOrUpdateFile, 
  deleteFile as removeFirestoreFile 
} from '../services/file.service';
import collaborativeDocManager from '../services/yjs.provider';
import { DEFAULT_FILES } from '../data/sampleFiles';

import WorkspaceNavbar from '../components/workspace/WorkspaceNavbar';
import FileExplorer from '../components/workspace/FileExplorer';
import CodeEditor from '../components/workspace/CodeEditor';
import AIAssistant from '../components/workspace/AIAssistant';
import TeamChat from '../components/workspace/TeamChat';
import ExecutionTerminal from '../components/workspace/ExecutionTerminal';
import InviteModal from '../components/workspace/InviteModal';
import SettingsModal from '../components/settings/SettingsModal';

export default function WorkspacePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, firebaseUser } = useContext(UserContext);
  const { showToast } = useToast();

  // Extract roomId from URL query param ?room=xxx or state
  const searchParams = new URLSearchParams(location.search);
  const roomIdFromUrl = searchParams.get('room') || location.state?.project?.roomId || location.state?.project?._id || 'demo-workspace';

  const [roomId, setRoomId] = useState(roomIdFromUrl);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [activePeers, setActivePeers] = useState([]);
  const [files, setFiles] = useState({});
  const [activeFileName, setActiveFileName] = useState('index.js');
  const [openTabs, setOpenTabs] = useState(['index.js']);

  // UI Panels state
  const [rightPanelTab, setRightPanelTab] = useState('ai');
  const [bottomPanelOpen, setBottomPanelOpen] = useState(true);
  const [mobileView, setMobileView] = useState('editor');
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState('deep-dark');
  const [isRunning, setIsRunning] = useState(false);
  const [loadingRoom, setLoadingRoom] = useState(true);

  // 1. Subscribe to Room Metadata
  useEffect(() => {
    if (!roomId) return;
    setLoadingRoom(true);

    const unsubRoom = subscribeToRoom(roomId, (roomData) => {
      if (roomData) {
        setCurrentRoom(roomData);
        if (roomData.activeFile && !files[roomData.activeFile]) {
          setActiveFileName(roomData.activeFile);
        }
      }
      setLoadingRoom(false);
    });

    const unsubMembers = subscribeToMembers(roomId, (membersList) => {
      setActivePeers(membersList);
    });

    const unsubFiles = subscribeToFiles(roomId, (filesMap) => {
      if (Object.keys(filesMap).length > 0) {
        setFiles(filesMap);
        // Sync Yjs doc with remote files
        Object.entries(filesMap).forEach(([name, fileObj]) => {
          collaborativeDocManager.updateDocFromFirestore(roomId, name, fileObj.content);
        });
      } else {
        // Fallback default files if room has none yet
        const defaultMap = {};
        Object.entries(DEFAULT_FILES).forEach(([name, f]) => {
          defaultMap[name] = {
            fileId: name,
            name,
            path: `/${name}`,
            language: f.language,
            content: f.content,
            version: 1,
            updatedBy: firebaseUser?.uid || 'system',
            updatedAt: new Date()
          };
        });
        setFiles(defaultMap);
      }
    });

    // Auto-join current user as member if authenticated
    if (firebaseUser) {
      joinRoom(roomId, {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: user?.name || firebaseUser.displayName || 'Developer'
      }).catch(err => {
        console.warn('[Workspace] Auto-join room error:', err);
      });
    }

    return () => {
      unsubRoom();
      unsubMembers();
      unsubFiles();
    };
  }, [roomId, firebaseUser]);

  // 2. Presence Heartbeat
  useEffect(() => {
    if (!roomId || !firebaseUser) return;

    const interval = setInterval(() => {
      updateMemberPresence(roomId, firebaseUser.uid, {
        status: 'online',
        activeFile: activeFileName
      }).catch(() => {});
    }, 15000);

    const handleBeforeUnload = () => {
      updateMemberPresence(roomId, firebaseUser.uid, {
        status: 'offline'
      }).catch(() => {});
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(interval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [roomId, firebaseUser, activeFileName]);

  // 3. Hotkey: Ctrl + Enter to run code
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        setBottomPanelOpen(true);
        setIsRunning(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectFile = (fileName) => {
    setActiveFileName(fileName);
    if (!openTabs.includes(fileName)) {
      setOpenTabs(prev => [...prev, fileName]);
    }
    if (firebaseUser) {
      updateMemberPresence(roomId, firebaseUser.uid, { activeFile: fileName });
    }
  };

  const handleCloseTab = (fileName) => {
    const updated = openTabs.filter(t => t !== fileName);
    setOpenTabs(updated);
    if (activeFileName === fileName) {
      setActiveFileName(updated[updated.length - 1] || 'index.js');
    }
  };

  const handleCreateFile = async (name) => {
    const newContent = `// Created: ${name}\nconsole.log("Ready in WebContainers");\n`;
    setFiles(prev => ({
      ...prev,
      [name]: {
        fileId: name,
        name,
        path: `/${name}`,
        language: name.endsWith('.ts') ? 'typescript' : 'javascript',
        content: newContent,
        version: 1,
        updatedBy: firebaseUser?.uid || 'user',
        updatedAt: new Date()
      }
    }));
    setOpenTabs(prev => [...prev, name]);
    setActiveFileName(name);

    if (firebaseUser) {
      await createOrUpdateFile(roomId, { name, content: newContent }, firebaseUser.uid);
    }
  };

  const handleChangeContent = (newContent) => {
    // 1. Update local reactive state
    setFiles(prev => ({
      ...prev,
      [activeFileName]: {
        ...prev[activeFileName],
        content: newContent
      }
    }));

    // 2. Debounced persistence to Firestore via Yjs manager
    if (firebaseUser) {
      collaborativeDocManager.scheduleSnapshotPersistence(
        roomId,
        activeFileName,
        newContent,
        firebaseUser.uid,
        1500
      );
    }
  };

  const handleApplyCodeFromAI = (code) => {
    handleChangeContent(code);
  };

  const handleInsertCodeFromAI = (code) => {
    const current = files[activeFileName]?.content || '';
    handleChangeContent(current + '\n\n' + code);
  };

  const activeFileObj = files[activeFileName] || { content: '' };

  return (
    <div className={`h-screen w-screen flex flex-col bg-[#09090B] text-white overflow-hidden select-none ${
      activeTheme === 'cyber-violet' ? 'theme-cyber-violet' : ''
    }`}>
      
      {/* 1. TOP NAVBAR */}
      <WorkspaceNavbar
        room={currentRoom || { name: 'Collaborative Workspace', roomId }}
        activePeers={activePeers}
        onOpenInvite={() => setIsInviteOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onRunCode={() => {
          setBottomPanelOpen(true);
          setIsRunning(true);
        }}
        isRunning={isRunning}
        activeTheme={activeTheme}
        setActiveTheme={setActiveTheme}
        bottomPanelOpen={bottomPanelOpen}
        toggleBottomPanel={() => setBottomPanelOpen(!bottomPanelOpen)}
      />

      {/* 2. MOBILE RESPONSIVE TAB BAR */}
      <div className="flex md:hidden bg-[#0C0C0F] border-b border-white/[0.08] text-xs font-mono justify-around py-1.5 select-none">
        <button
          onClick={() => setMobileView('editor')}
          className={`px-2 py-1 rounded ${mobileView === 'editor' ? 'bg-purple-600 text-white' : 'text-white/60'}`}
        >
          Editor
        </button>
        <button
          onClick={() => setMobileView('files')}
          className={`px-2 py-1 rounded ${mobileView === 'files' ? 'bg-purple-600 text-white' : 'text-white/60'}`}
        >
          Files
        </button>
        <button
          onClick={() => setMobileView('ai')}
          className={`px-2 py-1 rounded ${mobileView === 'ai' ? 'bg-purple-600 text-white' : 'text-white/60'}`}
        >
          Groq AI
        </button>
        <button
          onClick={() => setMobileView('chat')}
          className={`px-2 py-1 rounded ${mobileView === 'chat' ? 'bg-purple-600 text-white' : 'text-white/60'}`}
        >
          Chat
        </button>
        <button
          onClick={() => setMobileView('terminal')}
          className={`px-2 py-1 rounded ${mobileView === 'terminal' ? 'bg-purple-600 text-white' : 'text-white/60'}`}
        >
          Terminal
        </button>
      </div>

      {/* 3. MULTI-PANEL MAIN WORKSPACE */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* LEFT PANEL: FILE EXPLORER & ROOM MEMBERS */}
        <div className={`md:block ${mobileView === 'files' ? 'block absolute inset-0 z-20 bg-[#0C0C0F]' : 'hidden md:block'}`}>
          <FileExplorer
            files={files}
            activeFileName={activeFileName}
            onSelectFile={(f) => {
              handleSelectFile(f);
              setMobileView('editor');
            }}
            onCreateFile={handleCreateFile}
            activePeers={activePeers}
          />
        </div>

        {/* CENTER COLUMN: CODE EDITOR & BOTTOM EXECUTION PANEL */}
        <div className={`flex-1 flex flex-col min-w-0 ${mobileView === 'editor' ? 'flex' : 'hidden md:flex'}`}>
          <div className="flex-1 min-h-0 flex flex-col">
            <CodeEditor
              activeFile={activeFileName}
              fileContent={activeFileObj.content}
              onChangeContent={handleChangeContent}
              openTabs={openTabs}
              onCloseTab={handleCloseTab}
              onSelectTab={handleSelectFile}
              activePeers={activePeers}
            />
          </div>

          {bottomPanelOpen && (
            <ExecutionTerminal
              roomId={roomId}
              activeFile={activeFileName}
              fileContent={activeFileObj.content}
              files={files}
              isOpen={bottomPanelOpen}
              onClose={() => setBottomPanelOpen(false)}
              isRunning={isRunning}
              setIsRunning={setIsRunning}
            />
          )}
        </div>

        {/* RIGHT PANEL: AI ASSISTANT + TEAM CHAT */}
        <div className={`w-80 lg:w-96 bg-[#0D0D11] border-l border-white/[0.08] flex flex-col ${
          mobileView === 'ai' || mobileView === 'chat' ? 'flex absolute inset-0 z-20' : 'hidden md:flex'
        }`}>
          {/* Tab selector bar */}
          <div className="h-9 border-b border-white/[0.08] flex items-center px-2 text-xs font-medium bg-[#0C0C0F]">
            <button
              onClick={() => {
                setRightPanelTab('ai');
                if (mobileView === 'chat') setMobileView('ai');
              }}
              className={`flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 rounded transition ${
                (rightPanelTab === 'ai' && mobileView !== 'chat') || mobileView === 'ai'
                  ? 'bg-purple-600/20 text-purple-300 font-semibold border-b border-purple-500'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <i className="ri-sparkling-fill text-purple-400"></i>
              <span>Groq AI Assistant</span>
            </button>

            <button
              onClick={() => {
                setRightPanelTab('chat');
                if (mobileView === 'ai') setMobileView('chat');
              }}
              className={`flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 rounded transition ${
                (rightPanelTab === 'chat' && mobileView !== 'ai') || mobileView === 'chat'
                  ? 'bg-sky-500/20 text-sky-300 font-semibold border-b border-sky-400'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <i className="ri-chat-3-line text-sky-400"></i>
              <span>Team Chat</span>
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            </button>
          </div>

          {/* Right Panel View Switching */}
          {((rightPanelTab === 'ai' && mobileView !== 'chat') || mobileView === 'ai') ? (
            <AIAssistant
              roomId={roomId}
              activeFile={activeFileName}
              activeFileContent={activeFileObj.content}
              files={files}
              onApplyCode={handleApplyCodeFromAI}
              onInsertCode={handleInsertCodeFromAI}
              onShareToChat={(shareMsg) => {
                setRightPanelTab('chat');
              }}
            />
          ) : (
            <TeamChat
              roomId={roomId}
              activePeers={activePeers}
            />
          )}
        </div>

        {/* Mobile Terminal View */}
        {mobileView === 'terminal' && (
          <div className="md:hidden absolute inset-0 z-20 bg-[#09090B]">
            <ExecutionTerminal
              roomId={roomId}
              activeFile={activeFileName}
              fileContent={activeFileObj.content}
              files={files}
              isOpen={true}
              onClose={() => setMobileView('editor')}
              isRunning={isRunning}
              setIsRunning={setIsRunning}
            />
          </div>
        )}

      </div>

      {/* MODALS */}
      <InviteModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        roomId={roomId}
        roomName={currentRoom?.name}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

    </div>
  );
}
