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
          setError('Room not found. Check the room ID or URL.');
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
      showToast('Please sign in to join collaborative rooms.', 'error');
      navigate('/login');
      return;
    }

    const roomId = previewRoom ? previewRoom.roomId : roomInput.trim();
    setJoining(true);
    setError('');

    try {
      await joinRoom(roomId, {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: user.name || firebaseUser.displayName || 'Teammate'
      });

      showToast(`Joined ${previewRoom ? previewRoom.name : 'room'}!`, 'success');
      onClose();
      navigate(`/workspace?room=${roomId}`);
    } catch (err) {
      console.error('[JoinRoomModal] Error joining room:', err);
      setError(err.message || 'Failed to join room.');
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white border border-[#E9E1DC] rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-[#E9E1DC]">
          <div>
            <h3 className="font-heading text-lg font-bold text-[#20212A]">Join Coding Room</h3>
            <p className="text-xs text-[#66636A] mt-0.5">Enter a room ID or paste an invite link</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#66636A] hover:text-[#20212A] hover:bg-[#FFF9F5] transition"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {error}
          </div>
        )}

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#20212A] mb-1">
              Room ID or Invite URL
            </label>
            <input
              type="text"
              value={roomInput}
              onChange={(e) => handleLookup(e.target.value)}
              placeholder="e.g. room_173200987 or paste link"
              className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-xs text-[#20212A] outline-none font-mono"
            />
          </div>

          {loadingLookup && (
            <div className="text-xs text-[#66636A] flex items-center gap-2 font-mono">
              <i className="ri-loader-4-line animate-spin text-[#E98B70]"></i>
              <span>Verifying room...</span>
            </div>
          )}

          {previewRoom && (
            <div className="p-3.5 rounded-xl bg-[#FFF9F5] border border-[#E9E1DC]">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-[#20212A]">{previewRoom.name}</span>
                <span className="px-2 py-0.5 rounded bg-white text-[10px] font-mono text-[#20212A] border border-[#E9E1DC]">
                  {previewRoom.language}
                </span>
              </div>
              <p className="text-xs text-[#66636A] mt-1">{previewRoom.description || 'Collaborative workspace'}</p>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E9E1DC]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-[#66636A] hover:text-[#20212A]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleJoin}
              disabled={joining || !roomInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white text-xs font-semibold shadow-md transition disabled:opacity-50"
            >
              {joining ? 'Connecting...' : 'Join Workspace'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
