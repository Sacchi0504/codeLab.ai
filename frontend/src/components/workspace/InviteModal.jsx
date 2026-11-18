import React, { useState } from 'react';
import { useToast } from '../../context/toast.context';

export default function InviteModal({ isOpen, onClose, roomId, roomName }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [invitedList, setInvitedList] = useState([]);
  const [role, setRole] = useState('editor'); // 'editor', 'viewer'

  if (!isOpen) return null;

  const inviteUrl = `${window.location.origin}/workspace?room=${roomId || 'lab-neural-sync'}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    showToast('Room link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail) return;
    setInvitedList(prev => [...prev, { email: inviteEmail, role }]);
    showToast(`Invitation dispatched to ${inviteEmail}`, 'info');
    setInviteEmail('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <i className="ri-user-add-line text-lg"></i>
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Invite Teammates to Room</h2>
              <p className="text-xs text-white/50">{roomName || 'Collaborative Workspace'}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/5">
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Shareable Link Box */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
              Shareable Room Link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={inviteUrl}
                className="flex-1 bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white/80 outline-none"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-medium text-white transition flex items-center gap-1.5"
              >
                <i className={copied ? "ri-check-line" : "ri-file-copy-line"}></i>
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Direct Email Invite */}
          <form onSubmit={handleSendInvite} className="space-y-3 pt-2 border-t border-white/[0.06]">
            <label className="block text-xs font-mono uppercase tracking-wider text-white/70">
              Invite by Email Address
            </label>
            <div className="flex items-center gap-2">
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="flex-1 bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-[#151519] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white/80 outline-none"
              >
                <option value="editor">Can Edit</option>
                <option value="viewer">View Only</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition"
              >
                Send
              </button>
            </div>
          </form>

          {/* Pending / Active Invites */}
          {invitedList.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
              <span className="text-[11px] font-mono text-white/40 block">Invited Teammates:</span>
              {invitedList.map((inv, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs p-2 rounded bg-white/[0.03]">
                  <span className="font-mono text-white/80">{inv.email}</span>
                  <span className="text-[10px] text-purple-300 font-mono uppercase">{inv.role}</span>
                </div>
              ))}
            </div>
          )}

          {/* Security note */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[11px] text-white/50 flex items-center gap-2">
            <i className="ri-shield-check-line text-emerald-400 text-sm"></i>
            <span>Peers join with WebContainers isolation. Zero host machine access.</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-white/[0.08] flex justify-end bg-[#0E0E12]">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-white"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
