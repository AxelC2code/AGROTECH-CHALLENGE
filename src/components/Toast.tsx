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
      <div className="bg-[#121e1a] border border-secondary/60 text-textMain px-4 py-3.5 rounded-2xl shadow-[0_0_25px_rgba(16,185,129,0.25)] flex items-center justify-between gap-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-xl bg-secondary/20 text-secondary">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">¡Operación Exitosa!</p>
            <p className="text-xs text-textMuted mt-0.5">{message}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-textMuted hover:text-white p-1 rounded-lg transition-colors hover:bg-white/10"
          aria-label="Cerrar notificación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
