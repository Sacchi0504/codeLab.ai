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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <i className="ri-folder-add-line text-lg"></i>
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Create Collaborative Room</h2>
              <p className="text-xs text-white/50">Spin up an isolated real-time workspace on Firestore</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/5 transition"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
              <i className="ri-error-warning-line"></i>
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
              Room Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Distributed Rate Limiter"
              required
              className="w-full bg-[#151519] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will you and your team build in this room?"
              rows={2}
              className="w-full bg-[#151519] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                Primary Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="javascript">JavaScript (WebContainers)</option>
                <option value="typescript">TypeScript</option>
                <option value="html/css">HTML5 / CSS3 Canvas</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                Visibility
              </label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
                className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="private">Private (Invite only)</option>
                <option value="public">Public (Anyone with link)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
              Starter Template
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setTemplate('react-vite')}
                className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 transition ${
                  template === 'react-vite'
                    ? 'border-purple-500 bg-purple-600/15 text-purple-200'
                    : 'border-white/10 bg-[#151519] text-white/70 hover:border-white/20'
                }`}
              >
                <i className="ri-reactjs-line text-sky-400 text-base"></i>
                <div>
                  <p className="font-medium text-white">React 19 + Vite</p>
                  <p className="text-[10px] text-white/40">Hot reloading UI</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTemplate('node-api')}
                className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 transition ${
                  template === 'node-api'
                    ? 'border-purple-500 bg-purple-600/15 text-purple-200'
                    : 'border-white/10 bg-[#151519] text-white/70 hover:border-white/20'
                }`}
              >
                <i className="ri-server-line text-emerald-400 text-base"></i>
                <div>
                  <p className="font-medium text-white">Node.js API</p>
                  <p className="text-[10px] text-white/40">Microservice server</p>
                </div>
              </button>
            </div>
          </div>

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
              type="submit"
              disabled={loading || !name.trim()}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-medium shadow-lg shadow-purple-600/25 transition disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin"></i>
                  <span>Creating Room in Firestore...</span>
                </>
              ) : (
                <>
                  <span>Create Room</span>
                  <i className="ri-arrow-right-line"></i>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
