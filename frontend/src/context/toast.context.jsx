import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-2xl backdrop-blur-md transition-all duration-300 transform translate-y-0 opacity-100 ${
              toast.type === 'success'
                ? 'bg-[#111114]/90 border-emerald-500/40 text-emerald-300 shadow-emerald-500/10'
                : toast.type === 'error'
                ? 'bg-[#111114]/90 border-rose-500/40 text-rose-300 shadow-rose-500/10'
                : toast.type === 'ai'
                ? 'bg-[#111114]/90 border-purple-500/50 text-purple-200 shadow-purple-500/20'
                : 'bg-[#151519]/90 border-white/10 text-white shadow-black/50'
            }`}
          >
            {toast.type === 'success' && <i className="ri-checkbox-circle-fill text-emerald-400 text-lg"></i>}
            {toast.type === 'error' && <i className="ri-error-warning-fill text-rose-400 text-lg"></i>}
            {toast.type === 'ai' && <i className="ri-sparkling-fill text-purple-400 text-lg"></i>}
            {toast.type === 'info' && <i className="ri-information-fill text-blue-400 text-lg"></i>}
            <span className="flex-1">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white/40 hover:text-white transition"
            >
              <i className="ri-close-line"></i>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      showToast: (msg) => console.log('Toast:', msg)
    };
  }
  return context;
};

export default ToastContext;
