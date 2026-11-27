import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/user.context';
import { useToast } from '../../context/toast.context';
import { createRoom } from '../../services/room.service';

export default function CreateRoomModal({ isOpen, onClose, onRoomCreated }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [visibility, setVisibility] = useState('private');
  const [template, setTemplate] = useState('react-vite');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { user, firebaseUser } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (!user || !firebaseUser) {
      showToast('Please log in with Firebase to create a room.', 'error');
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const newRoom = await createRoom(
        {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: user.name || firebaseUser.displayName || 'Developer'
        },
        {
          name: name.trim(),
          description: description.trim(),
          language,
          visibility,
          template
        }
      );

      showToast(`Room "${newRoom.name}" created!`, 'success');
      onClose();
      if (onRoomCreated) onRoomCreated(newRoom);
      navigate(`/workspace?room=${newRoom.roomId}`, { state: { project: newRoom } });
    } catch (err) {
      console.error('[CreateRoomModal] Error creating room:', err);
      setError(err.message || 'Failed to create room in Firestore.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white border border-[#E9E1DC] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-[#E9E1DC]">
          <div>
            <h3 className="font-heading text-lg font-bold text-[#20212A]">Create New Project Room</h3>
            <p className="text-xs text-[#66636A] mt-0.5">Spin up a synchronized workspace with AI assistance</p>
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

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#20212A] mb-1">
              Project Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., ai-collaborative-whiteboard"
              required
              className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-xs text-[#20212A] outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#20212A] mb-1">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of your project goals..."
              rows={2}
              className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2 text-xs text-[#20212A] outline-none transition resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#20212A] mb-1">
                Primary Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] rounded-xl px-3 py-2 text-xs text-[#20212A] outline-none"
              >
                <option value="javascript">JavaScript (ES6)</option>
                <option value="typescript">TypeScript</option>
                <option value="html/css">HTML5 / CSS3</option>
                <option value="python">Python Sandbox</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20212A] mb-1">
                Visibility
              </label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
                className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] rounded-xl px-3 py-2 text-xs text-[#20212A] outline-none"
              >
                <option value="private">Private (Invite only)</option>
                <option value="public">Public (Community directory)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E9E1DC]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-[#66636A] hover:text-[#20212A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !name.trim()}
              className="px-5 py-2.5 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white text-xs font-semibold shadow-md transition disabled:opacity-50"
            >
              {loading ? 'Creating Room...' : 'Create Room'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
