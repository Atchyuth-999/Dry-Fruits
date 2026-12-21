import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-2.5 bg-brown text-cream px-4 py-3 rounded-md border border-almond/40 shadow-md text-sm"
        >
          {toast.tone === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-almond shrink-0" aria-hidden="true" />
          )}
          {toast.tone === 'info' && (
            <Info className="w-4 h-4 text-almond shrink-0" aria-hidden="true" />
          )}
          {toast.tone === 'error' && (
            <AlertCircle className="w-4 h-4 text-almond shrink-0" aria-hidden="true" />
          )}
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  );
};
