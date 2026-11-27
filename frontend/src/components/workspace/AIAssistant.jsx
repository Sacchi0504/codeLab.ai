import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/toast.context';
import { generateAICode, subscribeToAIGenerations, getAvailableModels } from '../../services/ai.service';

const QUICK_PROMPTS = [
  { label: 'Explain Code', icon: 'ri-lightbulb-line', prompt: 'Explain the algorithmic logic, complexity, and structure of this active file.' },
  { label: 'Fix Bugs', icon: 'ri-bug-line', prompt: 'Analyze this active file for potential runtime bugs, edge cases, or syntax errors and provide the fix.' },
  { label: 'Suggest Improvements', icon: 'ri-magic-line', prompt: 'Suggest performance, readability, and modern idiomatic improvements for this code.' },
  { label: 'Add Unit Tests', icon: 'ri-test-tube-line', prompt: 'Write comprehensive unit test cases covering edge cases for this file.' }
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
  const [rejectedIds, setRejectedIds] = useState(new Set());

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
      await generateAICode({
        roomId,
        prompt: promptText,
        model: selectedModel,
        activeFile,
        fileContent: activeFileContent,
        filesContext
      });

      showToast('AI response generated!', 'ai');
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

  const handleRejectChanges = (artId) => {
    setRejectedIds(prev => new Set([...prev, artId]));
    showToast('Suggested change rejected', 'info');
  };

  const handleInsertEditor = (code) => {
    onInsertCode(code);
    showToast(`Inserted snippet into ${activeFile}!`, 'success');
  };

  const handleShareToRoom = (code, text) => {
    onShareToChat({
      sender: { name: 'CodeLab AI', role: 'Assistant' },
      message: text || 'Generated shared code suggestion for the room:',
      snippet: code
    });
    showToast('Shared AI snippet to team chat!', 'success');
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full bg-[#202630] select-text overflow-hidden text-xs font-sans">
      
      {/* Model Selection Header */}
      <div className="h-9 px-3 border-b border-[#292F39] flex items-center justify-between text-xs bg-[#202630] select-none">
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#A8AFB9]">
          <i className="ri-robot-2-line text-[#A99BE8]"></i>
          <span>Model:</span>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-[#292F39] text-[#F4F4F5] font-sans font-medium px-2 py-0.5 rounded outline-none cursor-pointer"
          >
            {modelsList.map((m) => (
              <option key={m.id} value={m.id} className="bg-[#202630]">
                {m.displayName}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-[#8FC99B] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8FC99B] animate-pulse"></span>
          <span>AI Ready</span>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {generations.length === 0 ? (
          <div className="p-4 text-center rounded-xl bg-[#292F39] border border-white/5 text-[#A8AFB9]">
            <i className="ri-sparkling-fill text-2xl text-[#A99BE8] mb-2 block"></i>
            <p className="font-heading text-xs font-bold text-[#F4F4F5] mb-1">CodeLab AI Assistant</p>
            <p className="font-sans text-[11px] text-[#A8AFB9] mb-3">
              Ask questions, inspect active code, or use the quick actions below to generate solutions for {activeFile}.
            </p>
          </div>
        ) : (
          generations.map((gen) => (
            <div key={gen.generationId} className="flex flex-col gap-2">
              {/* User Prompt */}
              <div className="flex flex-col items-end">
                <div className="text-[10px] text-[#A8AFB9] font-mono mb-1">
                  {gen.userName || 'You'}
                </div>
                <div className="rounded-xl p-2.5 max-w-[92%] bg-[#292F39] text-[#F4F4F5] border border-white/10 shadow">
                  <p className="text-xs">{gen.prompt}</p>
                </div>
              </div>

              {/* AI Response Card */}
              <div className="flex flex-col items-start w-full">
                <div className="flex items-center gap-1.5 text-[10px] text-[#A8AFB9] font-mono mb-1">
                  <span className="text-[#A99BE8] font-semibold">CodeLab AI ({gen.model})</span>
                  {gen.tokensUsed && (
                    <span>• {gen.tokensUsed.totalTokens} tokens</span>
                  )}
                </div>

                <div className="rounded-xl p-3 max-w-[98%] bg-[#171B21] border border-[#292F39] text-[#F4F4F5] shadow w-full space-y-2">
                  {gen.result?.explanation && (
                    <p className="font-sans text-xs leading-relaxed text-[#F4F4F5]/90">
                      {gen.result.explanation}
                    </p>
                  )}

                  {/* Code Artifacts */}
                  {(gen.result?.artifacts || []).map((art, idx) => {
                    const artId = `${gen.generationId}_${idx}`;
                    const isRejected = rejectedIds.has(artId);
                    if (isRejected) {
                      return (
                        <div key={idx} className="p-2 rounded-lg bg-[#292F39]/50 border border-white/5 text-[11px] text-[#A8AFB9] italic font-mono">
                          Suggested change to {art.fileName} rejected.
                        </div>
                      );
                    }

                    return (
                      <div key={idx} className="rounded-xl bg-[#202630] border border-[#292F39] overflow-hidden">
                        <div className="h-7 px-2.5 bg-[#292F39] border-b border-[#292F39] flex items-center justify-between text-[10px] font-mono text-[#A8AFB9]">
                          <span className="text-[#E98B70] font-semibold">{art.fileName}</span>
                          <button
                            onClick={() => handleCopyCode(art.code)}
                            className="hover:text-[#F4F4F5] transition flex items-center gap-1"
                          >
                            <i className="ri-file-copy-line"></i>
                            <span>Copy</span>
                          </button>
                        </div>

                        <pre className="p-3 font-mono text-[11px] text-[#F4F4F5] bg-[#171B21] overflow-x-auto leading-relaxed max-h-60">
                          {art.code}
                        </pre>

                        {/* Explicit Review Controls: Apply & Reject (PRD Section 6.6) */}
                        <div className="p-2 bg-[#202630] border-t border-[#292F39] flex items-center gap-1.5 flex-wrap">
                          <button
                            onClick={() => handleApplyChanges(art.code)}
                            className="flex-1 py-1.5 px-3 rounded-lg bg-[#E98B70] hover:bg-[#d67b61] text-white text-[11px] font-semibold transition text-center flex items-center justify-center gap-1 shadow-sm"
                          >
                            <i className="ri-check-line"></i>
                            <span>Apply Code</span>
                          </button>

                          <button
                            onClick={() => handleRejectChanges(artId)}
                            className="py-1.5 px-2.5 rounded-lg bg-[#292F39] hover:bg-rose-950/40 text-[#A8AFB9] hover:text-rose-400 text-[11px] font-medium transition flex items-center gap-1 border border-white/5"
                          >
                            <i className="ri-close-line"></i>
                            <span>Reject</span>
                          </button>

                          <button
                            onClick={() => handleInsertEditor(art.code)}
                            className="py-1.5 px-2 rounded-lg bg-[#292F39] hover:bg-[#343c49] text-[#A8AFB9] hover:text-[#F4F4F5] text-[11px] font-medium transition flex items-center gap-1"
                            title="Insert into current cursor position"
                          >
                            <i className="ri-input-cursor-move"></i>
                          </button>

                          <button
                            onClick={() => handleShareToRoom(art.code, gen.result?.explanation || '')}
                            className="py-1.5 px-2 rounded-lg bg-[#292F39] hover:bg-[#343c49] text-[#A8AFB9] hover:text-[#A99BE8] text-[11px] font-medium transition flex items-center gap-1"
                            title="Broadcast to Room Chat"
                          >
                            <i className="ri-share-forward-line"></i>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))
        )}

        {isGenerating && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#292F39] border border-[#A99BE8]/30 text-[#A99BE8] text-xs font-mono">
            <i className="ri-loader-4-line animate-spin text-base"></i>
            <span>Generating code with {selectedModel}...</span>
          </div>
        )}
      </div>

      {/* Suggested Actions Selector */}
      <div className="p-2 border-t border-[#292F39] bg-[#202630] overflow-x-auto scrollbar-none flex items-center gap-1.5 select-none">
        {QUICK_PROMPTS.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSendPrompt(qp.prompt)}
            className="flex-shrink-0 px-2.5 py-1 rounded-full bg-[#292F39] hover:bg-[#E98B70]/15 hover:text-[#E98B70] border border-white/5 text-[10px] text-[#A8AFB9] transition flex items-center gap-1 font-sans font-medium"
          >
            <i className={qp.icon}></i>
            <span>{qp.label}</span>
          </button>
        ))}
      </div>

      {/* Input Prompt Box */}
      <div className="p-2.5 border-t border-[#292F39] bg-[#202630]">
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
            placeholder={`Ask CodeLab AI about ${activeFile || 'code'}...`}
            className="w-full bg-[#171B21] border border-[#292F39] focus:border-[#E98B70] rounded-xl px-3 py-2 text-xs text-[#F4F4F5] placeholder-[#A8AFB9]/50 outline-none pr-14 font-sans"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || isGenerating}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#E98B70] hover:bg-[#d67b61] text-white text-xs font-medium transition disabled:opacity-40"
          >
            <i className="ri-send-plane-fill"></i>
          </button>
        </form>
      </div>

    </div>
  );
}
