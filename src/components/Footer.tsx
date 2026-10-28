import { Leaf, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#0a1807]/90 backdrop-blur-md border-t border-white/10 py-8 px-4 sm:px-8 relative z-20 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Identidad */}
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full p-1 shadow-sm w-7 h-7 flex justify-center items-center shrink-0 border border-white/80">
            <img
              src="/PERU%20TECH%20WEEK.png"
              alt="Logo Peru Tech Week"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-display text-lg text-white uppercase tracking-tight">
            AGROTECH CHALLENGE 2026
          </span>
          <span className="text-[10px] font-tech text-white/50 hidden sm:inline">
            • Trujillo, Perú
          </span>
        </div>

        {/* Créditos */}
        <div className="flex items-center gap-2 text-xs font-tech text-white/70">
          <span>Desarrollado con</span>
          <Heart className="w-3.5 h-3.5 text-[#FF2E93] fill-[#FF2E93]" />
          <span>por:</span>
          <a
            href="https://github.com/AxelC2code"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-amber-300 border border-white/20 transition-all font-bold"
          >
            AxelC2code
          </a>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-tech text-white/40">
        <div className="flex items-center gap-1.5">
          <Leaf className="w-3 h-3 text-[#3E9422]" />
          <span>© 2026 AgroTech Challenge. En el marco de Peru Tech Week.</span>
        </div>
        <span>🌱 Innovación para el agro</span>
      </div>
    </footer>
  );
}
