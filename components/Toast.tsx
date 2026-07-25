import { useEffect } from 'react';

type ToastItem = {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
};

type ToastContainerProps = {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
};

const icons: Record<string, string> = {
  success: 'check_circle',
  error: 'error',
  info: 'info',
};

const colors: Record<string, string> = {
  success: 'bg-green-500/10 border-green-500/30 text-green-400',
  error: 'bg-red-500/10 border-red-500/30 text-red-400',
  info: 'bg-primary/10 border-primary/30 text-primary',
};

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  );
}

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div
      className={`flex items-center gap-2 px-4 py-3 rounded-xl border backdrop-blur-lg shadow-lg pointer-events-auto animate-in slide-in-from-bottom-4 ${colors[toast.type]}`}
    >
      <span className="material-symbols-outlined text-lg">{icons[toast.type]}</span>
      <span className="font-body-sm text-body-sm">{toast.message}</span>
    </div>
  );
}
