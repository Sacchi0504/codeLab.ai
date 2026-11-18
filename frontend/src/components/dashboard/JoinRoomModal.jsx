import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/user.context';
import { useToast } from '../../context/toast.context';
import { getRoom, joinRoom } from '../../services/room.service';

export default function JoinRoomModal({ isOpen, onClose }) {
  const [roomInput, setRoomInput] = useState('');
  const [previewRoom, setPreviewRoom] = useState(null);
  const [error, setError] = useState('');
  const [loadingLookup, setLoadingLookup] = useState(false);
  const [joining, setJoining] = useState(false);

  const { user, firebaseUser } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLookup = async (value) => {
    setRoomInput(value);
    setError('');

    const cleaned = value.trim()
      .replace(/^https?:\/\/.*\/workspace\?room=/, '')
      .replace(/^https?:\/\/.*\/room\//, '')
      .replace(/^https?:\/\/.*\/project\?id=/, '');
    
    if (!cleaned) {
      setPreviewRoom(null);
      return;
    }

    setLoadingLookup(true);
    try {
      const room = await getRoom(cleaned);
      if (room) {
        setPreviewRoom(room);
        setError('');
      } else {
        setPreviewRoom(null);
        if (cleaned.length > 5) {
          setError('Room not found on Firestore. Check the room ID or URL.');
        }
      }
    } catch (err) {
      console.warn('[JoinRoomModal] Error looking up room:', err);
      setError('Error verifying room in Firestore.');
    } finally {
      setLoadingLookup(false);
    }
  };

  const handleJoin = async () => {
    if (!previewRoom && !roomInput.trim()) {
      setError('Please enter a valid room ID or paste an invite link.');
      return;
    }

    if (!user || !firebaseUser) {
      showToast('Please log in with Firebase to join this room.', 'error');
      navigate('/login');
      return;
    }

    const targetRoomId = previewRoom?.roomId || roomInput.trim();
    setJoining(true);
    setError('');

    try {
      await joinRoom(targetRoomId, {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: user.name || firebaseUser.displayName || 'Developer'
      });

      showToast(`Joined ${previewRoom?.name || 'Room'}!`, 'success');
      onClose();
      navigate(`/workspace?room=${targetRoomId}`);
    } catch (err) {
      console.error('[JoinRoomModal] Join error:', err);
      setError(err.message || 'Failed to join room.');
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center border border-sky-500/20">
              <i className="ri-login-box-line text-lg"></i>
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Join Collaborative Room</h2>
              <p className="text-xs text-white/50">Enter room ID or paste an invitation link</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
              Room Code or Invite URL
            </label>
            <div className="relative">
              <input
                type="text"
                value={roomInput}
                onChange={(e) => handleLookup(e.target.value)}
                placeholder="Paste room ID (e.g. 5x4aB... or https://...)"
                className="w-full bg-[#151519] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-sky-500 font-mono"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm">
                {loadingLookup ? <i className="ri-loader-4-line animate-spin text-sky-400"></i> : <i className="ri-link"></i>}
              </span>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
              <i className="ri-error-warning-line"></i>
              <span>{error}</span>
            </div>
          )}

          {/* Room Live Preview Card */}
          {previewRoom && (
            <div className="p-4 rounded-xl bg-[#151519] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
                  Firestore Room Found
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>{previewRoom.status || 'Active'}</span>
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">{previewRoom.name}</h3>
                <p className="text-xs text-white/60 line-clamp-2 mt-0.5">{previewRoom.description}</p>
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-white/50 font-mono">
                <span>Owner: {previewRoom.ownerName || previewRoom.ownerEmail || 'Developer'}</span>
                <span className="text-purple-300 uppercase">{previewRoom.language}</span>
              </div>
            </div>
          )}

          {/* Modal Actions */}
          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-white/80 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleJoin}
              disabled={joining || (!previewRoom && !roomInput.trim())}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-medium shadow-lg shadow-sky-500/20 transition disabled:opacity-50 flex items-center gap-2"
            >
              {joining ? (
                <>
                  <i className="ri-loader-4-line animate-spin"></i>
                  <span>Joining Room...</span>
                </>
              ) : (
                <>
                  <span>Join Room</span>
                  <i className="ri-arrow-right-line"></i>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
