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
    <div className="min-h-screen bg-[#FFF9F5] text-[#20212A] flex flex-col md:flex-row font-sans selection:bg-[#E98B70]/20 selection:text-[#20212A]">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-white border-r border-[#E9E1DC] flex flex-col justify-between flex-shrink-0 z-20 shadow-sm">
        <div>
          {/* Logo brand */}
          <div className="p-5 border-b border-[#E9E1DC] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E98B70] flex items-center justify-center text-white">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                  <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-[#20212A] tracking-tight text-base">CodeLab</span>
                <span className="text-[10px] text-[#66636A] font-sans">Workspace Dashboard</span>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#8FC99B]" title="Active Session"></span>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 text-xs font-sans font-medium">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${
                activeTab === 'overview'
                  ? 'bg-[#E98B70]/10 text-[#E98B70] font-semibold'
                  : 'text-[#66636A] hover:text-[#20212A] hover:bg-[#FFF9F5]'
              }`}
            >
              <i className="ri-dashboard-line text-base text-[#E98B70]"></i>
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('my-rooms')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${
                activeTab === 'my-rooms'
                  ? 'bg-[#E98B70]/10 text-[#E98B70] font-semibold'
                  : 'text-[#66636A] hover:text-[#20212A] hover:bg-[#FFF9F5]'
              }`}
            >
              <i className="ri-folder-shared-line text-base text-[#A99BE8]"></i>
              <span>My Projects</span>
              <span className="ml-auto px-2 py-0.5 rounded-full bg-[#E9E1DC] text-[10px] text-[#20212A] font-mono">{myRooms.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('public')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${
                activeTab === 'public'
                  ? 'bg-[#E98B70]/10 text-[#E98B70] font-semibold'
                  : 'text-[#66636A] hover:text-[#20212A] hover:bg-[#FFF9F5]'
              }`}
            >
              <i className="ri-community-line text-base text-[#8FC99B]"></i>
              <span>Public Rooms</span>
              <span className="ml-auto px-2 py-0.5 rounded-full bg-[#E9E1DC] text-[10px] text-[#20212A] font-mono">{publicRooms.length}</span>
            </button>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#66636A] hover:text-[#20212A] hover:bg-[#FFF9F5] transition"
            >
              <i className="ri-settings-4-line text-base text-[#66636A]"></i>
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* User Profile Card at Bottom of Sidebar */}
        <div className="p-3 border-t border-[#E9E1DC] bg-white">
          {user ? (
            <div className="flex items-center gap-3 p-2 rounded-xl bg-[#FFF9F5] border border-[#E9E1DC]">
              <img
                src={user?.avatar || "https://api.dicebear.com/7.x/identicon/svg?seed=dev"}
                alt="User Avatar"
                className="w-9 h-9 rounded-lg object-cover ring-1 ring-[#E9E1DC]"
              />
              <div className="flex-1 truncate">
                <p className="text-xs font-semibold text-[#20212A] truncate">{user?.name || user?.email}</p>
                <p className="text-[10px] text-[#66636A] truncate font-mono">{user?.email}</p>
              </div>
              <button
                onClick={logout}
                title="Logout"
                className="p-1.5 text-[#66636A] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
              >
                <i className="ri-logout-box-r-line text-sm"></i>
              </button>
            </div>
          ) : (
            <div className="p-2">
              <button
                onClick={() => navigate('/login')}
                className="w-full py-2 px-3 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-xs font-semibold text-white transition text-center shadow-sm"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN DASHBOARD CONTENT AREA */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 max-w-7xl">
        
        {/* Header Greeting & Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#E9E1DC]">
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#20212A] tracking-tight mb-1">
              {getGreeting()}, {user?.name ? user.name.split(' ')[0] : 'Developer'}. Ready to build something?
            </h1>
            <p className="font-sans text-sm text-[#66636A]">
              Manage your collaborative coding rooms, invite teammates, and run code with AI assistance.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setIsJoinOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FFF9F5] border border-[#E9E1DC] text-[#20212A] text-xs font-semibold transition active:scale-95 flex items-center gap-2 shadow-sm"
            >
              <i className="ri-login-box-line text-[#66636A]"></i>
              <span>Join Room</span>
            </button>

            <button
              onClick={() => setIsCreateOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white text-xs font-semibold shadow-md transition active:scale-95 flex items-center gap-2"
            >
              <i className="ri-add-line"></i>
              <span>New Project</span>
            </button>
          </div>
        </div>

        {/* Real Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm">
            <div className="flex items-center justify-between text-[#66636A] text-xs mb-2 font-mono">
              <span>My Projects</span>
              <i className="ri-folder-line text-[#E98B70] text-base"></i>
            </div>
            <div className="font-heading text-2xl font-bold text-[#20212A]">{myRooms.length}</div>
            <div className="text-[11px] text-[#8FC99B] mt-1 flex items-center gap-1 font-mono font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FC99B]"></span>
              <span>Active workspaces</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm">
            <div className="flex items-center justify-between text-[#66636A] text-xs mb-2 font-mono">
              <span>Public Rooms</span>
              <i className="ri-team-line text-[#A99BE8] text-base"></i>
            </div>
            <div className="font-heading text-2xl font-bold text-[#20212A]">{publicRooms.length}</div>
            <div className="text-[11px] text-[#66636A] mt-1 font-mono">
              <span>Available to join</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm">
            <div className="flex items-center justify-between text-[#66636A] text-xs mb-2 font-mono">
              <span>AI Engine</span>
              <i className="ri-sparkling-fill text-[#A99BE8] text-base"></i>
            </div>
            <div className="font-heading text-xl font-bold text-[#20212A]">Groq Cloud</div>
            <div className="text-[11px] text-[#A99BE8] mt-1 font-mono font-medium">
              <span>Contextual Assistant</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm">
            <div className="flex items-center justify-between text-[#66636A] text-xs mb-2 font-mono">
              <span>Runtime</span>
              <i className="ri-terminal-box-line text-[#8FC99B] text-base"></i>
            </div>
            <div className="font-heading text-xl font-bold text-[#20212A]">WebContainers</div>
            <div className="text-[11px] text-[#66636A] mt-1 font-mono">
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
              placeholder="Search projects by name or description..."
              className="w-full bg-white border border-[#E9E1DC] focus:border-[#E98B70] rounded-xl px-4 py-2.5 text-xs text-[#20212A] placeholder-[#66636A]/50 outline-none pr-10 shadow-sm"
            />
            <i className="ri-search-line absolute right-3.5 top-1/2 -translate-y-1/2 text-[#66636A] text-sm"></i>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#66636A] font-sans font-medium hidden sm:inline">Language:</span>
            <select
              value={filterLanguage}
              onChange={(e) => setFilterLanguage(e.target.value)}
              className="bg-white border border-[#E9E1DC] rounded-xl px-3 py-2 text-xs text-[#20212A] outline-none shadow-sm font-sans"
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
            <h2 className="font-heading text-lg font-bold text-[#20212A] tracking-tight">
              {activeTab === 'public' ? 'Public Community Rooms' : 'My Collaborative Projects'}
            </h2>
            <span className="text-xs font-mono text-[#66636A]">{filteredRooms.length} projects</span>
          </div>

          {loadingRooms ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-[#E9E1DC] flex items-center justify-center gap-2 text-[#66636A] shadow-sm">
              <i className="ri-loader-4-line animate-spin text-xl text-[#E98B70]"></i>
              <span>Loading projects...</span>
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-[#E9E1DC] shadow-sm">
              <i className="ri-folder-open-line text-4xl text-[#66636A]/40 mb-3 block"></i>
              <h3 className="font-heading text-base font-bold text-[#20212A] mb-1">
                {activeTab === 'public' ? 'No public rooms found' : 'No projects created yet'}
              </h3>
              <p className="font-sans text-xs text-[#66636A] mb-4">
                {activeTab === 'public' ? 'Create a public room to let anyone join!' : 'Create your first collaborative room to begin coding together with AI.'}
              </p>
              <button
                onClick={() => setIsCreateOpen(true)}
                className="px-4 py-2 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white text-xs font-semibold shadow-sm transition"
              >
                Create New Project
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.roomId}
                  onClick={() => navigate(`/workspace?room=${room.roomId}`)}
                  className="group p-5 rounded-2xl bg-white border border-[#E9E1DC] hover:border-[#E98B70]/50 transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#8FC99B]"></span>
                        <h3 className="font-heading text-base font-bold text-[#20212A] group-hover:text-[#E98B70] transition">
                          {room.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md font-mono text-[10px] uppercase bg-[#FFF9F5] text-[#20212A] border border-[#E9E1DC]">
                          {room.language}
                        </span>
                        <button
                          onClick={(e) => copyRoomInvite(room.roomId, e)}
                          title="Copy Shareable Invite Link"
                          className="p-1.5 rounded-lg text-[#66636A] hover:text-[#20212A] hover:bg-[#FFF9F5] transition"
                        >
                          <i className="ri-share-box-line text-sm"></i>
                        </button>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-[#66636A] line-clamp-2 mb-4 leading-relaxed">
                      {room.description || 'Collaborative coding workspace'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E9E1DC] flex items-center justify-between text-xs text-[#66636A]">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-sans text-[#66636A]">
                        Owner: <span className="font-medium text-[#20212A]">{room.ownerName || room.ownerEmail || 'Developer'}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FFF9F5] text-[#66636A] border border-[#E9E1DC]">
                        {room.visibility === 'public' ? 'Public' : 'Private'}
                      </span>
                      <span className="text-[#E98B70] group-hover:translate-x-0.5 transition-transform">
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
