import { CheckCircle2, X, Sparkles } from 'lucide-react';

interface ToastProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
}

export function Toast({ message, isOpen, onClose }: ToastProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 left-6 sm:left-auto z-50 max-w-md animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="relative bg-[#13330c]/95 border border-emerald-400/40 text-white px-4 py-3.5 rounded-2xl shadow-2xl shadow-emerald-950/60 backdrop-blur-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-[#3E9422] to-emerald-400 text-white shadow-md shadow-[#3E9422]/40 shrink-0">
            <CheckCircle2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#FF2E93]" />
              <p className="text-[11px] font-tech uppercase tracking-wider font-bold text-emerald-300">
                AgroTech Challenge
              </p>
            </div>
            <p className="text-xs sm:text-sm text-white/95 font-sans mt-0.5 font-medium">{message}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          aria-label="Cerrar notificación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
