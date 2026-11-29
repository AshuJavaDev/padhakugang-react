import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import './toast.css';

const ToastContext = createContext(null);
const MAX_TOASTS = 3;
const DEFAULT_DURATION = 3500;
const ERROR_DURATION = 6000;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  const visibleToasts = useRef([]);
  const timers = useRef(new Map());

  const clearTimer = useCallback((id) => {
    const timer = timers.current.get(id);
    if (!timer) return;
    if (timer.timeoutId !== null) clearTimeout(timer.timeoutId);
    timers.current.delete(id);
  }, []);

  const dismiss = useCallback((id) => {
    clearTimer(id);
    visibleToasts.current = visibleToasts.current.filter((toast) => toast.id !== id);
    setToasts(visibleToasts.current);
  }, [clearTimer]);

  const startTimer = useCallback((id, duration) => {
    const timer = { remaining: duration, startedAt: Date.now(), timeoutId: null };
    timer.timeoutId = setTimeout(() => dismiss(id), duration);
    timers.current.set(id, timer);
  }, [dismiss]);

  const pauseTimer = useCallback((id) => {
    const timer = timers.current.get(id);
    if (!timer || timer.timeoutId === null) return;
    clearTimeout(timer.timeoutId);
    timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
    timer.timeoutId = null;
  }, []);

  const resumeTimer = useCallback((id) => {
    const timer = timers.current.get(id);
    if (!timer || timer.timeoutId !== null) return;
    timer.startedAt = Date.now();
    timer.timeoutId = setTimeout(() => dismiss(id), timer.remaining);
  }, [dismiss]);

  const addToast = useCallback((type, text) => {
    const id = ++nextId.current;
    const current = visibleToasts.current;
    const overflow = Math.max(0, current.length + 1 - MAX_TOASTS);
    current.slice(0, overflow).forEach((toast) => clearTimer(toast.id));
    visibleToasts.current = [
      ...current.slice(overflow),
      { id, type, text: String(text) },
    ];
    setToasts(visibleToasts.current);
    startTimer(id, type === 'error' ? ERROR_DURATION : DEFAULT_DURATION);
  }, [clearTimer, startTimer]);

  const api = useMemo(() => ({
    success: (text) => addToast('success', text),
    error: (text) => addToast('error', text),
    info: (text) => addToast('info', text),
  }), [addToast]);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => {
        if (timer.timeoutId !== null) clearTimeout(timer.timeoutId);
      });
      activeTimers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pg-toast-stack" aria-label="Notifications">
        {toasts.map(({ id, type, text }) => (
          <div
            key={id}
            className={`pg-toast pg-toast--${type}`}
            role={type === 'error' ? 'alert' : 'status'}
            aria-live={type === 'error' ? 'assertive' : 'polite'}
            aria-atomic="true"
            onMouseEnter={() => pauseTimer(id)}
            onMouseLeave={() => resumeTimer(id)}
          >
            <span className="pg-toast-message">{text}</span>
            <button
              type="button"
              className="pg-toast-close"
              aria-label="Close notification"
              onClick={() => dismiss(id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
