import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
}

export function Toast({ message, isOpen, onClose }: ToastProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed top-5 right-5 left-5 sm:left-auto z-50 max-w-md animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="bg-zinc-950/95 border border-emerald-500/40 text-zinc-100 px-4 py-3 rounded-md shadow-[0_0_30px_rgba(16,185,129,0.2)] flex items-center justify-between gap-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider font-semibold text-emerald-400">Operación Exitosa</p>
            <p className="text-xs text-zinc-300 mt-0.5">{message}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-zinc-500 hover:text-white p-1 rounded-sm transition-colors hover:bg-zinc-800"
          aria-label="Cerrar notificación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
