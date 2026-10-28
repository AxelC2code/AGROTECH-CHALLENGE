import { ExternalLink, Award } from 'lucide-react';

interface NavbarProps {
  driveUrl: string;
  whatsappUrl: string;
}

export function Navbar({ driveUrl, whatsappUrl }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4">
      <nav className="max-w-6xl mx-auto rounded-full bg-[#11270d]/70 backdrop-blur-xl border border-white/15 py-2.5 px-4 sm:px-6 flex items-center justify-between shadow-2xl shadow-black/30 transition-all">
        
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="bg-white rounded-full p-1 shadow-sm w-8 h-8 sm:w-9 sm:h-9 flex justify-center items-center shrink-0 border border-white/80 group-hover:scale-105 transition-transform">
            <img
              src="/PERU%20TECH%20WEEK.png"
              alt="Logo Peru Tech Week"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base sm:text-lg tracking-tight leading-none text-white uppercase">
              AGROTECH <span className="text-[#C11776] font-black">2026</span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-tech tracking-wider uppercase text-white/60">
              PERU TECH WEEK
            </span>
          </div>
        </a>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-tech font-bold uppercase tracking-wider text-emerald-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <span>Soporte WhatsApp</span>
          </a>

          <a
            href={driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full py-1.5 px-4 sm:py-2 sm:px-5 font-bold text-xs sm:text-sm bg-gradient-to-r from-[#C11776] to-[#D81B60] hover:from-[#A31163] hover:to-[#C11776] text-white shadow-lg shadow-[#C11776]/30 border border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5 group"
          >
            <Award className="w-3.5 h-3.5 text-amber-300 group-hover:rotate-12 transition-transform" />
            <span>Ver Constancias</span>
            <ExternalLink className="w-3 h-3 text-white/80" />
          </a>
        </div>

      </nav>
    </header>
  );
}
