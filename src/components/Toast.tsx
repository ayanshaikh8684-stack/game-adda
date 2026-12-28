import { Check, Info, Sparkles } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'coin';
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  const toneClasses =
    toast.tone === 'coin'
      ? 'border-amber-400/50 bg-[#1b1f3b]/95 text-amber-100 shadow-amber-500/20'
      : toast.tone === 'success'
        ? 'border-emerald-400/50 bg-[#152532]/95 text-emerald-100 shadow-emerald-500/20'
        : 'border-sky-400/40 bg-[#181c36]/95 text-slate-100 shadow-sky-500/15';

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className={`animate-toast-in pointer-events-none fixed top-20 left-1/2 z-[60] flex max-w-[92vw] items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur-md ${toneClasses}`}
    >
      {toast.tone === 'coin' ? (
        <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
      ) : toast.tone === 'success' ? (
        <Check className="h-4 w-4 shrink-0 text-emerald-300" />
      ) : (
        <Info className="h-4 w-4 shrink-0 text-sky-300" />
      )}
      <span className="truncate">{toast.text}</span>
    </div>
  );
}
