import { createContext, useCallback, useContext, useRef, useState } from "react";

const ToastContext = createContext(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const timer = useRef(null);

  const notify = useCallback((msg) => {
    setMessage(msg);
    setVisible(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setVisible(false), 2200);
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div role="status" aria-live="polite" className={`toast ${visible ? "on" : ""}`}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-panel px-4 py-2.5 text-sm font-medium text-white shadow-2xl shadow-black/60">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {message || "\u00A0"}
        </span>
      </div>
    </ToastContext.Provider>
  );
}