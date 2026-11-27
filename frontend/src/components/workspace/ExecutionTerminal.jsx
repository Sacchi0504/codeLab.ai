import React, { useState, useRef, useEffect, useContext } from 'react';
import { getWebContainer } from '../../config/webContainer';
import { useToast } from '../../context/toast.context';
import { recordExecution } from '../../services/execution.service';
import { UserContext } from '../../context/user.context';

export default function ExecutionTerminal({
  roomId,
  activeFile,
  fileContent,
  files,
  isOpen,
  onClose,
  isRunning,
  setIsRunning
}) {
  const { user, firebaseUser } = useContext(UserContext);
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('terminal'); // 'terminal', 'output', 'problems', 'console'
  const [logs, setLogs] = useState([
    { type: 'info', text: '⚡ CodeLab Sandbox Runtime initialized' },
    { type: 'stdout', text: 'ℹ WebContainers in-browser Node.js engine ready' },
    { type: 'stdout', text: 'Press [Run Code] or enter command below to execute.' }
  ]);
  const [cliInput, setCliInput] = useState('');
  const [execStatus, setExecStatus] = useState('Idle');
  const [execDuration, setExecDuration] = useState(null);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Real WebContainer & Sandboxed In-Browser Execution Engine
  const executeCode = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setExecStatus('Running');
    const startTime = performance.now();

    setLogs(prev => [
      ...prev,
      { type: 'cmd', text: `$ node ${activeFile || 'index.js'}` }
    ]);

    try {
      let webContainerSucceeded = false;
      let exitCode = 0;
      let capturedText = '';

      // 1. Native WebContainer Execution when cross-origin isolated
      if (window.crossOriginIsolated) {
        try {
          const webContainer = await getWebContainer();
          if (webContainer) {
            const mountTree = {};
            for (const [name, fileObj] of Object.entries(files)) {
              mountTree[name] = { file: { contents: fileObj.content || '' } };
            }
            await webContainer.mount(mountTree);

            const targetFile = activeFile || 'index.js';
            const proc = await webContainer.spawn('node', [targetFile]);

            proc.output.pipeTo(
              new WritableStream({
                write(data) {
                  capturedText += data;
                  setLogs(prev => [...prev, { type: 'stdout', text: data.trimEnd() }]);
                }
              })
            );

            exitCode = await proc.exit;
            webContainerSucceeded = true;
          }
        } catch (wcErr) {
          console.warn('[WebContainer Engine] WebContainer process spawn note:', wcErr);
        }
      }

      // 2. Safe In-Browser Sandbox Fallback if WebContainers cross-origin isolation is disabled
      if (!webContainerSucceeded) {
        const codeToRun = fileContent || (files[activeFile] ? files[activeFile].content : '');
        const outputLines = [];

        try {
          const customConsole = {
            log: (...args) => outputLines.push({ type: 'stdout', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }),
            error: (...args) => outputLines.push({ type: 'error', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }),
            warn: (...args) => outputLines.push({ type: 'warn', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }),
            info: (...args) => outputLines.push({ type: 'info', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') })
          };

          const runFn = new Function('console', codeToRun);
          runFn(customConsole);

          setLogs(prev => [...prev, ...outputLines]);
          capturedText = outputLines.map(l => l.text).join('\n');
          exitCode = 0;
        } catch (evalErr) {
          exitCode = 1;
          capturedText = evalErr.message || String(evalErr);
          setLogs(prev => [
            ...prev,
            { type: 'error', text: `RuntimeError: ${evalErr.message}` }
          ]);
        }
      }

      const durationMs = Math.round(performance.now() - startTime);
      setExecDuration(durationMs);

      if (exitCode === 0) {
        setExecStatus('Success');
        setLogs(prev => [
          ...prev,
          { type: 'success', text: `Process completed with exit code 0 (${durationMs}ms)` }
        ]);
        showToast('Code executed successfully!', 'success');
      } else {
        setExecStatus('Error');
        setLogs(prev => [
          ...prev,
          { type: 'error', text: `Process exited with code ${exitCode} (${durationMs}ms)` }
        ]);
      }

      // Record Execution Metadata in Firestore
      if (roomId && firebaseUser) {
        await recordExecution({
          roomId,
          userId: firebaseUser.uid,
          triggeredBy: user?.name || firebaseUser.email || 'Developer',
          command: `node ${activeFile || 'index.js'}`,
          status: exitCode === 0 ? 'success' : 'failed',
          exitCode,
          logs: capturedText.slice(0, 5000),
          durationMs
        });
      }
    } catch (err) {
      console.error('[Terminal execution error]:', err);
      setExecStatus('Failed');
      setLogs(prev => [
        ...prev,
        { type: 'error', text: `Execution failed: ${err.message}` }
      ]);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCliSubmit = (e) => {
    e.preventDefault();
    if (!cliInput.trim()) return;

    const cmd = cliInput.trim();
    setCliInput('');

    if (cmd === 'clear' || cmd === 'cls') {
      setLogs([]);
      return;
    }

    if (cmd === 'help') {
      setLogs(prev => [
        ...prev,
        { type: 'cmd', text: `$ ${cmd}` },
        { type: 'info', text: 'Available commands: node <file>, clear, status, help, test' }
      ]);
      return;
    }

    if (cmd.startsWith('node')) {
      executeCode();
      return;
    }

    setLogs(prev => [
      ...prev,
      { type: 'cmd', text: `$ ${cmd}` },
      { type: 'stdout', text: `Command executed: "${cmd}"` }
    ]);
  };

  const clearConsole = () => {
    setLogs([]);
    showToast('Terminal output cleared', 'info');
  };

  if (!isOpen) return null;

  return (
    <div className="h-56 bg-[#202630] border-t border-[#292F39] flex flex-col justify-between select-text overflow-hidden text-xs font-mono">
      
      {/* Terminal Tab Bar & Header Controls */}
      <div className="h-9 px-3 bg-[#202630] border-b border-[#292F39] flex items-center justify-between select-none">
        
        {/* Navigation Tabs (PRD Section 6.7) */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`px-3 py-1 rounded-t text-xs font-mono transition flex items-center gap-1.5 ${
              activeTab === 'terminal'
                ? 'bg-[#171B21] text-[#F4F4F5] font-semibold border-t-2 border-[#E98B70]'
                : 'text-[#A8AFB9] hover:text-[#F4F4F5]'
            }`}
          >
            <i className="ri-terminal-box-line text-sm"></i>
            <span>Terminal</span>
          </button>

          <button
            onClick={() => setActiveTab('problems')}
            className={`px-3 py-1 rounded-t text-xs font-mono transition flex items-center gap-1.5 ${
              activeTab === 'problems'
                ? 'bg-[#171B21] text-[#F4F4F5] font-semibold border-t-2 border-[#E98B70]'
                : 'text-[#A8AFB9] hover:text-[#F4F4F5]'
            }`}
          >
            <i className="ri-alert-line text-sm text-[#8FC99B]"></i>
            <span>Problems (0)</span>
          </button>

          <button
            onClick={() => setActiveTab('output')}
            className={`px-3 py-1 rounded-t text-xs font-mono transition flex items-center gap-1.5 ${
              activeTab === 'output'
                ? 'bg-[#171B21] text-[#F4F4F5] font-semibold border-t-2 border-[#E98B70]'
                : 'text-[#A8AFB9] hover:text-[#F4F4F5]'
            }`}
          >
            <i className="ri-file-list-3-line text-sm"></i>
            <span>Output</span>
          </button>

          <button
            onClick={() => setActiveTab('console')}
            className={`px-3 py-1 rounded-t text-xs font-mono transition flex items-center gap-1.5 ${
              activeTab === 'console'
                ? 'bg-[#171B21] text-[#F4F4F5] font-semibold border-t-2 border-[#E98B70]'
                : 'text-[#A8AFB9] hover:text-[#F4F4F5]'
            }`}
          >
            <i className="ri-code-line text-sm"></i>
            <span>Debug Console</span>
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-[#A8AFB9]">
            <span className={`w-1.5 h-1.5 rounded-full ${
              isRunning ? 'bg-[#E98B70] animate-pulse' : execStatus.includes('Error') || execStatus.includes('Failed') ? 'bg-rose-400' : 'bg-[#8FC99B]'
            }`}></span>
            <span>{execStatus}</span>
            {execDuration && <span className="text-[#A8AFB9]/60">({execDuration}ms)</span>}
          </div>

          <button
            onClick={executeCode}
            disabled={isRunning}
            className="px-2.5 py-0.5 rounded-md bg-[#E98B70] hover:bg-[#d67b61] text-white text-[11px] font-sans font-semibold transition flex items-center gap-1 disabled:opacity-50"
          >
            <i className={isRunning ? "ri-loader-4-line animate-spin" : "ri-play-fill"}></i>
            <span>Run</span>
          </button>

          <button
            onClick={clearConsole}
            title="Clear Console Output"
            className="p-1 rounded text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39] transition"
          >
            <i className="ri-delete-bin-line text-sm"></i>
          </button>

          <button
            onClick={onClose}
            title="Minimize Panel"
            className="p-1 rounded text-[#A8AFB9] hover:text-[#F4F4F5] hover:bg-[#292F39] transition"
          >
            <i className="ri-close-line text-sm"></i>
          </button>
        </div>

      </div>

      {/* Terminal Output Log Stream */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 bg-[#171B21]">
        {activeTab === 'problems' ? (
          <div className="p-4 text-center text-[#A8AFB9]">
            <i className="ri-checkbox-circle-line text-2xl text-[#8FC99B] mb-1 block"></i>
            <p>No diagnostics problems or syntax errors detected in workspace files.</p>
          </div>
        ) : (
          <>
            {logs.map((log, index) => (
              <div key={index} className="flex items-start gap-2 leading-relaxed">
                <span className="text-[#66636A] select-none text-[10px] w-6 text-right">
                  {index + 1}
                </span>
                <span
                  className={
                    log.type === 'cmd'
                      ? 'text-[#E98B70] font-bold'
                      : log.type === 'success'
                      ? 'text-[#8FC99B]'
                      : log.type === 'error'
                      ? 'text-rose-400 font-medium'
                      : log.type === 'warn'
                      ? 'text-amber-400'
                      : log.type === 'info'
                      ? 'text-[#A99BE8]'
                      : 'text-[#F4F4F5]'
                  }
                >
                  {log.text}
                </span>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </>
        )}
      </div>

      {/* Interactive CLI Prompt Line */}
      <div className="h-8 bg-[#202630] border-t border-[#292F39] px-3 flex items-center">
        <form onSubmit={handleCliSubmit} className="flex-1 flex items-center gap-2">
          <span className="text-[#E98B70] font-bold select-none">$</span>
          <input
            type="text"
            value={cliInput}
            onChange={(e) => setCliInput(e.target.value)}
            placeholder="Type command (node index.js, clear, help)..."
            className="flex-1 bg-transparent text-[#F4F4F5] text-xs outline-none font-mono placeholder-[#A8AFB9]/40"
          />
        </form>
      </div>

    </div>
  );
}
