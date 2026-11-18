import React, { useState, useContext } from 'react';
import { UserContext } from '../../context/user.context';
import { useToast } from '../../context/toast.context';

export default function SettingsModal({ isOpen, onClose }) {
  const { user, setUser } = useContext(UserContext);
  const { showToast } = useToast();

  const [activeSection, setActiveSection] = useState('profile');
  const [name, setName] = useState(user?.name || 'Alex Chen');
  const [username, setUsername] = useState(user?.username || 'alexchen');
  const [bio, setBio] = useState('Staff Architect building distributed AI tools.');
  const [theme, setTheme] = useState('deep-dark');
  const [fontSize, setFontSize] = useState('14');
  const [tabSize, setTabSize] = useState('2');
  const [wordWrap, setWordWrap] = useState(true);
  const [aiModel, setAiModel] = useState('gpt-4o');
  const [temperature, setTemperature] = useState(0.2);
  const [autoSuggest, setAutoSuggest] = useState(true);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (user) {
      setUser({
        ...user,
        name,
        username
      });
    }
    showToast('Preferences updated successfully!', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-3xl h-[600px] max-h-[90vh] shadow-2xl flex flex-col overflow-hidden text-white">
        
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <i className="ri-settings-3-line text-purple-400 text-lg"></i>
            <h2 className="text-base font-semibold text-white">Preferences & Settings</h2>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white p-1 rounded-lg">
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {/* Settings Body with Sidebar + Content */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Settings Navigation Sidebar */}
          <div className="w-56 bg-[#0E0E12] border-r border-white/[0.08] p-3 space-y-1 text-xs">
            <button
              onClick={() => setActiveSection('profile')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 transition ${
                activeSection === 'profile' ? 'bg-purple-600/15 text-purple-300 font-medium' : 'text-white/60 hover:text-white'
              }`}
            >
              <i className="ri-user-settings-line"></i>
              <span>Profile Settings</span>
            </button>

            <button
              onClick={() => setActiveSection('editor')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 transition ${
                activeSection === 'editor' ? 'bg-purple-600/15 text-purple-300 font-medium' : 'text-white/60 hover:text-white'
              }`}
            >
              <i className="ri-code-box-line"></i>
              <span>Editor Preferences</span>
            </button>

            <button
              onClick={() => setActiveSection('ai')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 transition ${
                activeSection === 'ai' ? 'bg-purple-600/15 text-purple-300 font-medium' : 'text-white/60 hover:text-white'
              }`}
            >
              <i className="ri-sparkling-line"></i>
              <span>AI Preferences</span>
            </button>

            <button
              onClick={() => setActiveSection('appearance')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 transition ${
                activeSection === 'appearance' ? 'bg-purple-600/15 text-purple-300 font-medium' : 'text-white/60 hover:text-white'
              }`}
            >
              <i className="ri-palette-line"></i>
              <span>Appearance</span>
            </button>

            <button
              onClick={() => setActiveSection('security')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 transition ${
                activeSection === 'security' ? 'bg-purple-600/15 text-purple-300 font-medium' : 'text-white/60 hover:text-white'
              }`}
            >
              <i className="ri-shield-keyhole-line"></i>
              <span>Account Security</span>
            </button>

            <button
              onClick={() => setActiveSection('privacy')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 transition ${
                activeSection === 'privacy' ? 'bg-purple-600/15 text-purple-300 font-medium' : 'text-white/60 hover:text-white'
              }`}
            >
              <i className="ri-lock-line"></i>
              <span>Privacy & Audit</span>
            </button>
          </div>

          {/* Settings Panel Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeSection === 'profile' && (
              <div className="space-y-4 max-w-md">
                <h3 className="text-sm font-semibold text-white">Profile Information</h3>
                <div>
                  <label className="block text-xs font-mono uppercase text-white/60 mb-1">Display Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-white/60 mb-1">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-white/60 mb-1">Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-purple-500 resize-none"
                  />
                </div>
              </div>
            )}

            {activeSection === 'editor' && (
              <div className="space-y-4 max-w-md">
                <h3 className="text-sm font-semibold text-white">Code Editor Settings</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase text-white/60 mb-1">Font Size (px)</label>
                    <select
                      value={fontSize}
                      onChange={(e) => setFontSize(e.target.value)}
                      className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    >
                      <option value="12">12px</option>
                      <option value="14">14px (Recommended)</option>
                      <option value="16">16px</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-white/60 mb-1">Tab Indentation</label>
                    <select
                      value={tabSize}
                      onChange={(e) => setTabSize(e.target.value)}
                      className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    >
                      <option value="2">2 spaces</option>
                      <option value="4">4 spaces</option>
                    </select>
                  </div>
                </div>
                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-white/80 select-none">
                    <input
                      type="checkbox"
                      checked={wordWrap}
                      onChange={(e) => setWordWrap(e.target.checked)}
                      className="w-4 h-4 rounded bg-white/5 border-white/20 text-purple-600"
                    />
                    <span>Enable Word Wrap in Editor</span>
                  </label>
                </div>
              </div>
            )}

            {activeSection === 'ai' && (
              <div className="space-y-4 max-w-md">
                <h3 className="text-sm font-semibold text-white">AI Assistant Configuration</h3>
                <div>
                  <label className="block text-xs font-mono uppercase text-white/60 mb-1">Primary LLM Model</label>
                  <select
                    value={aiModel}
                    onChange={(e) => setAiModel(e.target.value)}
                    className="w-full bg-[#151519] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  >
                    <option value="gpt-4o">CodeLab GPT-4o (Optimized for Multi-File AST)</option>
                    <option value="claude-3-5">Claude 3.5 Sonnet (Architecture & Systems)</option>
                    <option value="deepseek-coder">DeepSeek Coder V2 (Low-latency)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-white/60 mb-1">
                    Temperature: {temperature} (Lower = More deterministic)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-white/80 select-none">
                    <input
                      type="checkbox"
                      checked={autoSuggest}
                      onChange={(e) => setAutoSuggest(e.target.checked)}
                      className="w-4 h-4 rounded bg-white/5 border-white/20 text-purple-600"
                    />
                    <span>Stream real-time peer suggestions</span>
                  </label>
                </div>
              </div>
            )}

            {activeSection === 'appearance' && (
              <div className="space-y-4 max-w-md">
                <h3 className="text-sm font-semibold text-white">Interface Theme</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTheme('deep-dark')}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 ${
                      theme === 'deep-dark' ? 'border-purple-500 bg-purple-600/15' : 'border-white/10 bg-[#151519]'
                    }`}
                  >
                    <span className="font-semibold text-xs text-white">Deep Dark (#09090B)</span>
                    <span className="text-[10px] text-white/50">Developer default palette</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTheme('cyber-violet')}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 ${
                      theme === 'cyber-violet' ? 'border-purple-500 bg-purple-600/15' : 'border-white/10 bg-[#151519]'
                    }`}
                  >
                    <span className="font-semibold text-xs text-purple-300">Cyber Violet</span>
                    <span className="text-[10px] text-white/50">Higher violet ambient glow</span>
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div className="space-y-4 max-w-md">
                <h3 className="text-sm font-semibold text-white">Account Security</h3>
                <p className="text-xs text-white/60">
                  Two-factor authentication is active on this account via Hardware Key & TOTP.
                </p>
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                  <i className="ri-shield-check-fill text-base"></i>
                  <span>End-to-end encrypted room sessions active.</span>
                </div>
              </div>
            )}

            {activeSection === 'privacy' && (
              <div className="space-y-4 max-w-md">
                <h3 className="text-sm font-semibold text-white">Data Retention & Sandboxing</h3>
                <p className="text-xs text-white/60">
                  CodeLab AI runs code client-side via WebContainers. Your code does not execute on centralized application servers without consent.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-3 border-t border-white/[0.08] flex items-center justify-end gap-3 bg-[#0E0E12]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white/80"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium"
          >
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}
