import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/user.context';
import { useToast } from '../context/toast.context';
import { subscribeToUserRooms, subscribeToPublicRooms } from '../services/room.service';

import CreateRoomModal from '../components/dashboard/CreateRoomModal';
import JoinRoomModal from '../components/dashboard/JoinRoomModal';
import SettingsModal from '../components/settings/SettingsModal';

export default function DashboardPage() {
  const { user, firebaseUser, logout, loading: authLoading } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [myRooms, setMyRooms] = useState([]);
  const [publicRooms, setPublicRooms] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [loadingRooms, setLoadingRooms] = useState(true);

  // Subscribe to user's real Firestore rooms
  useEffect(() => {
    if (!firebaseUser) {
      setLoadingRooms(false);
      return;
    }

    const unsubUserRooms = subscribeToUserRooms(firebaseUser.uid, (rooms) => {
      setMyRooms(rooms);
      setLoadingRooms(false);
    });

    const unsubPublicRooms = subscribeToPublicRooms((rooms) => {
      setPublicRooms(rooms);
    });

    return () => {
      unsubUserRooms();
      unsubPublicRooms();
    };
  }, [firebaseUser]);

  const copyRoomInvite = (roomId, e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/workspace?room=${roomId}`;
    navigator.clipboard.writeText(url);
    showToast(`Invite link copied to clipboard!`, 'success');
  };

  const displayedRooms = activeTab === 'public' ? publicRooms : myRooms;

  const filteredRooms = displayedRooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (room.description && room.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLang = filterLanguage === 'all' || room.language === filterLanguage;
    return matchesSearch && matchesLang;
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex flex-col md:flex-row selection:bg-purple-600/30 selection:text-purple-200">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#0C0C0F] border-r border-white/[0.08] flex flex-col justify-between flex-shrink-0 z-20">
        <div>
          {/* Logo brand */}
          <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 p-[1px]">
                <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                    <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
                  </svg>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-white tracking-tight text-sm">CodeLab AI</span>
                <span className="text-[10px] text-white/40 font-mono">Firebase Workstation</span>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Connected to Firestore"></span>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 text-xs font-medium">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${
                activeTab === 'overview'
                  ? 'bg-purple-600/15 text-purple-300 border border-purple-500/20 font-semibold'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <i className="ri-dashboard-line text-base text-purple-400"></i>
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('my-rooms')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${
                activeTab === 'my-rooms'
                  ? 'bg-purple-600/15 text-purple-300 border border-purple-500/20 font-semibold'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <i className="ri-folder-shared-line text-base text-sky-400"></i>
              <span>My Rooms</span>
              <span className="ml-auto px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-white/50">{myRooms.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('public')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${
                activeTab === 'public'
                  ? 'bg-purple-600/15 text-purple-300 border border-purple-500/20 font-semibold'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <i className="ri-community-line text-base text-emerald-400"></i>
              <span>Public Rooms</span>
              <span className="ml-auto px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-white/50">{publicRooms.length}</span>
            </button>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.04] transition"
            >
              <i className="ri-settings-4-line text-base text-white/50"></i>
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* User Profile Card at Bottom of Sidebar */}
        <div className="p-3 border-t border-white/[0.08] bg-[#0E0E12]">
          {user ? (
            <div className="flex items-center gap-3 p-2 rounded-xl bg-white/[0.03]">
              <img
                src={user?.avatar || "https://api.dicebear.com/7.x/identicon/svg?seed=dev"}
                alt="User Avatar"
                className="w-9 h-9 rounded-lg object-cover ring-1 ring-white/10"
              />
              <div className="flex-1 truncate">
                <p className="text-xs font-semibold text-white truncate">{user?.name || user?.email}</p>
                <p className="text-[10px] text-white/40 truncate font-mono">{user?.email}</p>
              </div>
              <button
                onClick={logout}
                title="Logout"
                className="p-1.5 text-white/40 hover:text-rose-400 hover:bg-white/5 rounded-lg transition"
              >
                <i className="ri-logout-box-r-line text-sm"></i>
              </button>
            </div>
          ) : (
            <div className="p-2">
              <button
                onClick={() => navigate('/login')}
                className="w-full py-2 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-medium text-white transition text-center"
              >
                Sign In with Firebase
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN DASHBOARD CONTENT AREA */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 max-w-7xl">
        
        {/* Header Greeting & Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/[0.08]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
              {getGreeting()}, {user?.name ? user.name.split(' ')[0] : 'Developer'}. Ready to build something?
            </h1>
            <p className="text-sm text-white/60">
              Manage your real-time Firestore rooms, collaborate with teammates, and execute in WebContainers.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setIsJoinOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-medium transition active:scale-95 flex items-center gap-2"
            >
              <i className="ri-login-box-line text-sky-400"></i>
              <span>Join Room</span>
            </button>

            <button
              onClick={() => setIsCreateOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-medium shadow-lg shadow-purple-600/25 transition active:scale-95 flex items-center gap-2"
            >
              <i className="ri-add-line"></i>
              <span>Create New Room</span>
            </button>
          </div>
        </div>

        {/* Real Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-[#111114] border border-white/[0.08]">
            <div className="flex items-center justify-between text-white/50 text-xs mb-2 font-mono">
              <span>My Rooms</span>
              <i className="ri-door-open-line text-purple-400"></i>
            </div>
            <div className="text-2xl font-bold text-white">{myRooms.length}</div>
            <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Firestore synced</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#111114] border border-white/[0.08]">
            <div className="flex items-center justify-between text-white/50 text-xs mb-2 font-mono">
              <span>Public Rooms</span>
              <i className="ri-team-line text-sky-400"></i>
            </div>
            <div className="text-2xl font-bold text-white">{publicRooms.length}</div>
            <div className="text-[11px] text-sky-400 mt-1 font-mono">
              <span>Available to join</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#111114] border border-white/[0.08]">
            <div className="flex items-center justify-between text-white/50 text-xs mb-2 font-mono">
              <span>AI Engine</span>
              <i className="ri-sparkling-fill text-amber-400"></i>
            </div>
            <div className="text-xl font-bold text-white">Groq Cloud</div>
            <div className="text-[11px] text-purple-300 mt-1 font-mono">
              <span>GPT-OSS 20B/120B</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#111114] border border-white/[0.08]">
            <div className="flex items-center justify-between text-white/50 text-xs mb-2 font-mono">
              <span>Runtime</span>
              <i className="ri-terminal-box-line text-emerald-400"></i>
            </div>
            <div className="text-xl font-bold text-white">WebContainers</div>
            <div className="text-[11px] text-white/50 mt-1 font-mono">
              <span>In-browser Node.js</span>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rooms by name or description..."
              className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 outline-none pr-10"
            />
            <i className="ri-search-line absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm"></i>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40 font-mono hidden sm:inline">Language:</span>
            <select
              value={filterLanguage}
              onChange={(e) => setFilterLanguage(e.target.value)}
              className="bg-[#111114] border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white/80 outline-none"
            >
              <option value="all">All Languages</option>
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="html/css">HTML/CSS</option>
            </select>
          </div>
        </div>

        {/* ROOMS LIST */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white tracking-tight">
              {activeTab === 'public' ? 'Public Community Rooms' : 'My Collaborative Rooms'}
            </h2>
            <span className="text-xs font-mono text-white/40">{filteredRooms.length} rooms</span>
          </div>

          {loadingRooms ? (
            <div className="p-12 text-center rounded-2xl bg-[#111114] border border-white/[0.06] flex items-center justify-center gap-2 text-white/50">
              <i className="ri-loader-4-line animate-spin text-xl text-purple-400"></i>
              <span>Loading rooms from Firestore...</span>
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-[#111114] border border-white/[0.06]">
              <i className="ri-folder-open-line text-3xl text-white/20 mb-3 block"></i>
              <h3 className="text-sm font-semibold text-white mb-1">
                {activeTab === 'public' ? 'No public rooms found' : 'No rooms created yet'}
              </h3>
              <p className="text-xs text-white/50 mb-4">
                {activeTab === 'public' ? 'Create a public room to let anyone join!' : 'Create your first collaborative room to begin coding together with AI.'}
              </p>
              <button
                onClick={() => setIsCreateOpen(true)}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition"
              >
                Create Room
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.roomId}
                  onClick={() => navigate(`/workspace?room=${room.roomId}`)}
                  className="group p-5 rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-purple-500/40 hover:bg-[#151519] transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-lg hover:shadow-purple-950/20"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <h3 className="text-base font-semibold text-white group-hover:text-purple-300 transition">
                          {room.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded font-mono text-[10px] uppercase bg-white/5 text-purple-300 border border-white/10">
                          {room.language}
                        </span>
                        <button
                          onClick={(e) => copyRoomInvite(room.roomId, e)}
                          title="Copy Shareable Invite Link"
                          className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition"
                        >
                          <i className="ri-share-box-line text-sm"></i>
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-white/60 line-clamp-2 mb-4 leading-relaxed">
                      {room.description || 'Collaborative coding workspace'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-white/50">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-white/50">
                        Owner: {room.ownerName || room.ownerEmail || 'Developer'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-purple-300">
                        {room.visibility === 'public' ? 'Public' : 'Private'}
                      </span>
                      <span className="text-purple-400 group-hover:translate-x-0.5 transition-transform">
                        <i className="ri-arrow-right-line"></i>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>

      {/* MODALS */}
      <CreateRoomModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onRoomCreated={(room) => setMyRooms(prev => [room, ...prev])}
      />

      <JoinRoomModal
        isOpen={isJoinOpen}
        onClose={() => setIsJoinOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

    </div>
  );
}
