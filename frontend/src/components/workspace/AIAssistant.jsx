import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/toast.context';
import { generateAICode, subscribeToAIGenerations, getAvailableModels } from '../../services/ai.service';

const QUICK_PROMPTS = [
  { label: 'Generate component', icon: 'ri-add-circle-line', prompt: 'Generate a real-time reactive state component with animation frame hooks' },
  { label: 'Fix bugs', icon: 'ri-bug-line', prompt: 'Analyze active file for any async race conditions, unhandled exceptions, or memory leaks' },
  { label: 'Refactor code', icon: 'ri-magic-line', prompt: 'Refactor this logic to use modern async/await with clean error boundaries' },
  { label: 'Explain code', icon: 'ri-lightbulb-line', prompt: 'Explain the algorithmic time complexity and data flow of this active file' },
  { label: 'Add unit tests', icon: 'ri-test-tube-line', prompt: 'Write comprehensive unit test cases covering edge cases and zero inputs' }
];

export default function AIAssistant({
  roomId,
  activeFile,
  activeFileContent,
  files,
  onApplyCode,
  onInsertCode,
  onShareToChat
}) {
  const { showToast } = useToast();
  const [generations, setGenerations] = useState([]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('openai/gpt-oss-20b');
  const [modelsList, setModelsList] = useState([]);

  // Load available models from registry
  useEffect(() => {
    getAvailableModels().then(setModelsList);
  }, []);

  // Subscribe to real-time AI generation records from Firestore
  useEffect(() => {
    if (!roomId) return;
    const unsub = subscribeToAIGenerations(roomId, (list) => {
      setGenerations(list);
    });
    return () => unsub();
  }, [roomId]);

  const handleSendPrompt = async (textToSend) => {
    const promptText = (typeof textToSend === 'string' ? textToSend : inputPrompt).trim();
    if (!promptText) return;

    setInputPrompt('');
    setIsGenerating(true);

    // Build context dictionary of other files
    const filesContext = {};
    if (files) {
      Object.entries(files).forEach(([name, fileObj]) => {
        if (name !== activeFile && fileObj.content) {
          filesContext[name] = fileObj.content.slice(0, 1500);
        }
      });
    }

    try {
      const result = await generateAICode({
        roomId,
        prompt: promptText,
        model: selectedModel,
        activeFile,
        fileContent: activeFileContent,
        filesContext
      });

      showToast('AI response generated with Groq!', 'ai');
    } catch (err) {
      console.error('[AIAssistant] Error:', err);
      showToast(err.message || 'AI generation failed', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    showToast('Code copied to clipboard!', 'info');
  };

  const handleApplyChanges = (code) => {
    onApplyCode(code);
    showToast(`Applied changes to ${activeFile}!`, 'success');
  };

  const handleInsertEditor = (code) => {
    onInsertCode(code);
    showToast(`Inserted snippet into ${activeFile}!`, 'success');
  };

  const handleShareToRoom = (code, text) => {
    onShareToChat({
      sender: { name: 'CodeLab AI (Groq)', role: 'Assistant' },
      message: text || 'Generated shared code suggestion for the room:',
      snippet: code
    });
    showToast('Shared AI snippet to team chat!', 'success');
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full bg-[#0D0D11] select-text overflow-hidden text-xs">
      
      {/* Model Selection Header */}
      <div className="h-9 px-3 border-b border-white/[0.08] flex items-center justify-between text-xs bg-[#0E0E12] select-none">
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/50">
          <i className="ri-robot-2-line text-purple-400"></i>
          <span>Model:</span>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-transparent text-purple-300 font-semibold outline-none cursor-pointer"
          >
            {modelsList.map((m) => (
              <option key={m.id} value={m.id} className="bg-[#111114]">
                {m.displayName}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Groq Cloud</span>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {generations.length === 0 ? (
          <div className="p-4 text-center rounded-xl bg-white/[0.02] border border-white/[0.06] text-white/50">
            <i className="ri-sparkling-fill text-2xl text-purple-400/60 mb-2 block"></i>
            <p className="text-xs font-semibold text-white/80 mb-1">Groq AI Co-Pilot Ready</p>
            <p className="text-[11px] text-white/40 mb-3">
              Ask for component generation, bug fixes, explanations, or unit tests for {activeFile}.
            </p>
          </div>
        ) : (
          generations.map((gen) => (
            <div key={gen.generationId} className="flex flex-col gap-2">
              {/* User Prompt */}
              <div className="flex flex-col items-end">
                <div className="text-[10px] text-white/40 font-mono mb-1">
                  {gen.userName || 'You'}
                </div>
                <div className="rounded-xl p-2.5 max-w-[92%] bg-purple-600 text-white shadow">
                  <p className="text-xs">{gen.prompt}</p>
                </div>
              </div>

              {/* AI Response Card */}
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-1.5 text-[10px] text-white/40 font-mono mb-1">
                  <span className="text-purple-400 font-semibold">CodeLab AI ({gen.model})</span>
                  {gen.tokensUsed && (
                    <span>• {gen.tokensUsed.totalTokens} tokens</span>
                  )}
                </div>

                <div className="rounded-xl p-3 max-w-[98%] bg-[#151519] border border-white/[0.08] text-white/90 shadow w-full space-y-2">
                  {gen.result?.explanation && (
                    <p className="text-xs leading-relaxed text-white/80">
                      {gen.result.explanation}
                    </p>
                  )}

                  {/* Artifacts */}
                  {(gen.result?.artifacts || []).map((art, idx) => (
                    <div key={idx} className="rounded-lg bg-[#09090B] border border-white/10 overflow-hidden">
                      <div className="h-7 px-2.5 bg-[#111114] border-b border-white/10 flex items-center justify-between text-[10px] font-mono text-white/50">
                        <span className="text-purple-300 font-semibold">{art.fileName}</span>
                        <button
                          onClick={() => handleCopyCode(art.code)}
                          className="hover:text-white transition flex items-center gap-1"
                        >
                          <i className="ri-file-copy-line"></i>
                          <span>Copy</span>
                        </button>
                      </div>

                      <pre className="p-3 font-mono text-[11px] text-purple-200 overflow-x-auto leading-relaxed max-h-60">
                        {art.code}
                      </pre>

                      <div className="p-2 bg-[#111114] border-t border-white/10 flex items-center gap-1.5 flex-wrap">
                        <button
                          onClick={() => handleApplyChanges(art.code)}
                          className="flex-1 py-1 px-2 rounded bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-medium transition text-center flex items-center justify-center gap-1"
                        >
                          <i className="ri-check-double-line"></i>
                          <span>Apply to {activeFile}</span>
                        </button>

                        <button
                          onClick={() => handleInsertEditor(art.code)}
                          className="py-1 px-2 rounded bg-white/5 hover:bg-white/10 text-white/80 text-[11px] font-medium transition flex items-center gap-1"
                        >
                          <i className="ri-input-cursor-move"></i>
                          <span>Insert</span>
                        </button>

                        <button
                          onClick={() => handleShareToRoom(art.code, gen.result?.explanation || '')}
                          className="py-1 px-2 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[11px] font-medium transition flex items-center gap-1"
                        >
                          <i className="ri-share-forward-line"></i>
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}

        {isGenerating && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <i className="ri-loader-4-line animate-spin text-base"></i>
            <span>Groq Cloud synthesizing code with {selectedModel}...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts Selector */}
      <div className="p-2 border-t border-white/[0.06] bg-[#0E0E12] overflow-x-auto scrollbar-none flex items-center gap-1.5 select-none">
        {QUICK_PROMPTS.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSendPrompt(qp.prompt)}
            className="flex-shrink-0 px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-purple-600/20 hover:text-purple-300 hover:border-purple-500/30 border border-white/10 text-[10px] text-white/60 transition flex items-center gap-1 font-mono"
          >
            <i className={qp.icon}></i>
            <span>{qp.label}</span>
          </button>
        ))}
      </div>

      {/* Input Prompt Box */}
      <div className="p-2.5 border-t border-white/[0.08] bg-[#0C0C0F]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendPrompt();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder={`Ask Groq AI about ${activeFile || 'project'}...`}
            className="w-full bg-[#151519] border border-white/10 focus:border-purple-500 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none pr-14"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || isGenerating}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition disabled:opacity-40"
          >
            <i className="ri-send-plane-fill"></i>
          </button>
        </form>
      </div>

    </div>
  );
}
