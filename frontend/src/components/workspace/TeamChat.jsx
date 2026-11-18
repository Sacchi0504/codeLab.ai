import React, { useState, useRef, useEffect, useContext } from 'react';
import { UserContext } from '../../context/user.context';
import { useToast } from '../../context/toast.context';
import { sendMessage, subscribeToMessages } from '../../services/message.service';

export default function TeamChat({
  roomId,
  activePeers
}) {
  const { user, firebaseUser } = useContext(UserContext);
  const { showToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [snippetOpen, setSnippetOpen] = useState(false);
  const [codeSnippet, setCodeSnippet] = useState('');
  const messagesEndRef = useRef(null);

  // Subscribe to real Firestore messages
  useEffect(() => {
    if (!roomId) return;
    const unsub = subscribeToMessages(roomId, (msgs) => {
      setMessages(msgs);
    });
    return () => unsub();
  }, [roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() && !codeSnippet.trim()) return;

    if (!firebaseUser) {
      showToast('You must be logged in to chat.', 'error');
      return;
    }

    const text = inputText.trim();
    const snippet = codeSnippet.trim() ? {
      code: codeSnippet.trim(),
      language: 'javascript'
    } : null;

    setInputText('');
    setCodeSnippet('');
    setSnippetOpen(false);

    try {
      await sendMessage(roomId, {
        senderId: firebaseUser.uid,
        senderName: user?.name || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Developer',
        senderEmail: firebaseUser.email || '',
        senderAvatar: user?.avatar,
        message: text,
        snippet,
        type: snippet ? 'ai_share' : 'chat'
      });
    } catch (err) {
      console.error('[TeamChat] Error sending message:', err);
      showToast(err.message || 'Failed to send message', 'error');
    }
  };

  const handleEmojiClick = (emoji) => {
    setInputText(prev => prev + emoji);
  };

  const copySnippet = (code) => {
    navigator.clipboard.writeText(code);
    showToast('Copied code snippet!', 'info');
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full bg-[#0D0D11] select-text overflow-hidden text-xs">
      
      {/* Presence Header */}
      <div className="h-9 px-3 border-b border-white/[0.08] flex items-center justify-between text-xs bg-[#0E0E12] select-none">
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/50">
          <i className="ri-team-line text-sky-400"></i>
          <span className="text-white/80 font-medium">Room Chat</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-sky-400 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
          <span>{(activePeers || []).length} teammates online</span>
        </div>
      </div>

      {/* Message History */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3.5">
        {messages.length === 0 ? (
          <div className="p-4 text-center rounded-xl bg-white/[0.02] border border-white/[0.06] text-white/40">
            <i className="ri-chat-voice-line text-2xl text-sky-400/60 mb-2 block"></i>
            <p className="text-xs font-semibold text-white/70 mb-1">Room Chat Initialized</p>
            <p className="text-[11px]">Send a message or code snippet to your teammates in this room.</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.senderId === firebaseUser?.uid;
            const isAI = msg.type === 'ai_share' || msg.senderName.includes('AI');

            return (
              <div
                key={msg.messageId}
                className={`flex flex-col gap-1 ${isMe ? 'items-end' : 'items-start'}`}
              >
                {/* Message Header */}
                <div className="flex items-center gap-1.5 text-[10px] text-white/40 font-mono">
                  <span className={`font-semibold ${
                    isAI ? 'text-purple-400' : isMe ? 'text-sky-400' : 'text-white/80'
                  }`}>
                    {isMe ? 'You' : msg.senderName}
                  </span>
                  <span>•</span>
                  <span>
                    {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                  </span>
                </div>

                {/* Message bubble */}
                <div
                  className={`rounded-xl p-2.5 max-w-[90%] leading-relaxed ${
                    isAI
                      ? 'bg-purple-950/30 border border-purple-500/30 text-purple-100'
                      : isMe
                      ? 'bg-sky-600 text-white'
                      : 'bg-[#151519] border border-white/[0.08] text-white/90'
                  }`}
                >
                  {msg.message && <p className="text-xs">{msg.message}</p>}

                  {/* Code snippet inside chat */}
                  {msg.snippet && (
                    <div className="mt-2 rounded-lg bg-[#09090B] border border-white/10 overflow-hidden font-mono text-[11px]">
                      <div className="px-2 py-1 bg-white/5 flex items-center justify-between text-[10px] text-white/50 border-b border-white/10">
                        <span>Code Snippet</span>
                        <button
                          onClick={() => copySnippet(msg.snippet?.code || '')}
                          className="hover:text-white transition"
                        >
                          Copy
                        </button>
                      </div>
                      <pre className="p-2 text-sky-200 overflow-x-auto whitespace-pre max-h-48">
                        {msg.snippet.code}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Snippet Input Expansion */}
      {snippetOpen && (
        <div className="p-2.5 bg-[#111114] border-t border-white/10">
          <div className="flex items-center justify-between mb-1.5 text-[10px] font-mono text-white/50">
            <span>Attach Code Snippet:</span>
            <button
              onClick={() => setSnippetOpen(false)}
              className="text-white/40 hover:text-white"
            >
              Cancel
            </button>
          </div>
          <textarea
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="// Paste code snippet to share with teammates..."
            rows={3}
            className="w-full bg-[#09090B] border border-white/10 rounded-lg p-2 font-mono text-[11px] text-sky-200 outline-none focus:border-sky-500 resize-none"
          />
        </div>
      )}

      {/* Emoji Reactions Bar */}
      <div className="px-2.5 py-1 bg-[#0E0E12] border-t border-white/[0.06] flex items-center gap-1.5 select-none">
        {['🚀', '🔥', '👀', '👍', '❤️', '💡'].map((em) => (
          <button
            key={em}
            onClick={() => handleEmojiClick(em)}
            className="p-1 rounded hover:bg-white/10 text-xs transition"
          >
            {em}
          </button>
        ))}
        <button
          onClick={() => setSnippetOpen(!snippetOpen)}
          className={`ml-auto px-2 py-0.5 rounded text-[10px] font-mono transition flex items-center gap-1 ${
            snippetOpen ? 'bg-purple-600 text-white' : 'bg-white/5 text-white/60 hover:text-white'
          }`}
        >
          <i className="ri-code-line"></i>
          <span>Snippet</span>
        </button>
      </div>

      {/* Message Input Box */}
      <div className="p-2.5 border-t border-white/[0.08] bg-[#0C0C0F]">
        <form onSubmit={handleSend} className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type message to room..."
            className="w-full bg-[#151519] border border-white/10 focus:border-sky-500 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none pr-12"
          />
          <button
            type="submit"
            disabled={!inputText.trim() && !codeSnippet.trim()}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium transition disabled:opacity-40"
          >
            <i className="ri-send-plane-fill"></i>
          </button>
        </form>
      </div>

    </div>
  );
}
