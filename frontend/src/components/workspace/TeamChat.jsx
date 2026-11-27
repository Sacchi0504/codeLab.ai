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
    <div className="flex-1 flex flex-col justify-between h-full bg-[#202630] select-text overflow-hidden text-xs font-sans">
      
      {/* Presence Header */}
      <div className="h-9 px-3 border-b border-[#292F39] flex items-center justify-between text-xs bg-[#202630] select-none">
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#A8AFB9]">
          <i className="ri-team-line text-[#8FC99B]"></i>
          <span className="text-[#F4F4F5] font-medium font-sans">Room Chat</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#8FC99B] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8FC99B] animate-pulse"></span>
          <span>{(activePeers || []).length} online</span>
        </div>
      </div>

      {/* Message History */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3.5">
        {messages.length === 0 ? (
          <div className="p-4 text-center rounded-xl bg-[#292F39] border border-white/5 text-[#A8AFB9]">
            <i className="ri-chat-voice-line text-2xl text-[#E98B70] mb-2 block"></i>
            <p className="font-heading text-xs font-bold text-[#F4F4F5] mb-1">Room Chat Initialized</p>
            <p className="font-sans text-[11px]">Send messages or code snippets to collaborators in this room.</p>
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
                <div className="flex items-center gap-1.5 text-[10px] text-[#A8AFB9] font-mono">
                  <span className={`font-semibold ${
                    isAI ? 'text-[#A99BE8]' : isMe ? 'text-[#E98B70]' : 'text-[#F4F4F5]'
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
                      ? 'bg-[#292F39] border border-[#A99BE8]/30 text-[#F4F4F5]'
                      : isMe
                      ? 'bg-[#E98B70] text-white shadow-sm'
                      : 'bg-[#292F39] border border-white/5 text-[#F4F4F5]'
                  }`}
                >
                  {msg.message && <p className="text-xs font-sans">{msg.message}</p>}

                  {/* Code snippet inside chat */}
                  {msg.snippet && (
                    <div className="mt-2 rounded-lg bg-[#171B21] border border-[#292F39] overflow-hidden font-mono text-[11px]">
                      <div className="px-2 py-1 bg-[#202630] flex items-center justify-between text-[10px] text-[#A8AFB9] border-b border-[#292F39]">
                        <span>Code Snippet</span>
                        <button
                          onClick={() => copySnippet(msg.snippet?.code || '')}
                          className="hover:text-[#F4F4F5] transition"
                        >
                          Copy
                        </button>
                      </div>
                      <pre className="p-2 text-[#F4F4F5] overflow-x-auto whitespace-pre max-h-48">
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
        <div className="p-2.5 bg-[#202630] border-t border-[#292F39]">
          <div className="flex items-center justify-between mb-1.5 text-[10px] font-mono text-[#A8AFB9]">
            <span>Attach Code Snippet:</span>
            <button
              onClick={() => setSnippetOpen(false)}
              className="text-[#A8AFB9] hover:text-[#F4F4F5]"
            >
              Cancel
            </button>
          </div>
          <textarea
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="// Paste code snippet to share with teammates..."
            rows={3}
            className="w-full bg-[#171B21] border border-[#292F39] rounded-lg p-2 font-mono text-[11px] text-[#F4F4F5] outline-none focus:border-[#E98B70] resize-none"
          />
        </div>
      )}

      {/* Emoji Reactions Bar */}
      <div className="px-2.5 py-1 bg-[#202630] border-t border-[#292F39] flex items-center gap-1.5 select-none">
        {['🚀', '🔥', '👀', '👍', '❤️', '💡'].map((em) => (
          <button
            key={em}
            onClick={() => handleEmojiClick(em)}
            className="p-1 rounded hover:bg-[#292F39] text-xs transition"
          >
            {em}
          </button>
        ))}
        <button
          onClick={() => setSnippetOpen(!snippetOpen)}
          className={`ml-auto px-2 py-0.5 rounded text-[10px] font-mono transition flex items-center gap-1 ${
            snippetOpen ? 'bg-[#E98B70] text-white' : 'bg-[#292F39] text-[#A8AFB9] hover:text-[#F4F4F5]'
          }`}
        >
          <i className="ri-code-line"></i>
          <span>Snippet</span>
        </button>
      </div>

      {/* Message Input Box */}
      <div className="p-2.5 border-t border-[#292F39] bg-[#202630]">
        <form onSubmit={handleSend} className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type message to room..."
            className="w-full bg-[#171B21] border border-[#292F39] focus:border-[#E98B70] rounded-xl px-3 py-2 text-xs text-[#F4F4F5] placeholder-[#A8AFB9]/40 outline-none pr-12 font-sans"
          />
          <button
            type="submit"
            disabled={!inputText.trim() && !codeSnippet.trim()}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#E98B70] hover:bg-[#d67b61] text-white text-xs font-medium transition disabled:opacity-40"
          >
            <i className="ri-send-plane-fill"></i>
          </button>
        </form>
      </div>

    </div>
  );
}
