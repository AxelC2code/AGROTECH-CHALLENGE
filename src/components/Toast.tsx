import { CheckCircle2, X, Terminal } from 'lucide-react';

interface ToastProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
}

export function Toast({ message, isOpen, onClose }: ToastProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed top-5 right-5 left-5 sm:left-auto z-50 max-w-md animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="relative bg-black/90 border border-green-500/60 text-gray-100 px-4 py-3.5 rounded-lg shadow-[0_0_25px_rgba(34,197,94,0.35)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 flex items-center justify-between gap-3 backdrop-blur-xl">
        {/* Cyber corner accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-green-400"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-purple-500"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-purple-500"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-green-400"></div>

        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-green-500/10 text-green-400 border border-green-500/40 shadow-[0_0_10px_rgba(34,197,94,0.3)]">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-purple-400" />
              <p className="text-[10px] font-mono uppercase tracking-widest font-bold text-green-400">
                [SYS_EVENT: CONFIRMED]
              </p>
            </div>
            <p className="text-xs text-green-50/80 font-sans mt-0.5">{message}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-zinc-500 hover:text-purple-400 p-1 rounded transition-colors hover:bg-purple-950/30 cursor-pointer"
          aria-label="Cerrar notificación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
