import { Award, Sparkles, Heart, Users, ChevronDown, ExternalLink } from 'lucide-react';

interface HeroGratitudeProps {
  onCertificateClick: () => void;
  onAlliesClick: () => void;
}

export function HeroGratitude({ onCertificateClick, onAlliesClick }: HeroGratitudeProps) {
  const driveUrl = "https://drive.google.com/drive/folders/1G8DzbBDR40WGdNr2AGvQTFpNRQgSaCF6?usp=sharing";

  return (
    <div className="relative w-full overflow-hidden bg-transparent text-white z-10">

      {/* ========================================================================= */}
      {/* 1. NAVBAR SUPERIOR CONTEXTUAL                                            */}
      {/* ========================================================================= */}
      <header className="relative z-30 w-full pt-4 sm:pt-6 px-4 sm:px-8">
        <nav className="w-full mx-auto rounded-2xl md:rounded-full bg-white/15 backdrop-blur-md border border-white/25 shadow-lg shadow-black/10 py-3 px-4 sm:px-6 flex items-center justify-between transition-all">

          {/* Logo Oficial y Nombre */}
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-1 sm:p-1.5 shadow-sm flex justify-center items-center shrink-0 w-8 h-8 sm:w-10 sm:h-10 overflow-hidden border border-white/80">
              <img
                src="/PERU%20TECH%20WEEK.png"
                alt="Logo Oficial Peru Tech Week"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl tracking-tight leading-none text-white drop-shadow-sm uppercase">
                AGROTECH <span className="text-[#C11776] font-black">2026</span>
              </span>
              <span className="text-[10px] sm:text-xs font-tech tracking-wider uppercase text-white/80">
                PERU TECH WEEK • TRUJILLO
              </span>
            </div>
          </div>

          {/* Badges de Estado (Desktop) */}
          <div className="hidden lg:flex items-center justify-center gap-2.5 mx-auto">
            <span className="rounded-full py-1.5 px-3.5 font-semibold text-xs bg-white/15 backdrop-blur-md border border-white/30 text-white flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              Edición Concluida con Éxito
            </span>
            <span className="rounded-full py-1.5 px-3.5 font-semibold text-xs bg-[#C11776]/25 border border-[#C11776]/40 text-pink-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF2E93]" />
              Constancias Oficiales Emitidos
            </span>
          </div>

          {/* Botón CTA Navbar: Ver Certificados */}
          <a
            href={driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full py-2 px-4 sm:py-2.5 sm:px-6 font-bold text-xs sm:text-sm bg-gradient-to-r from-[#C11776] to-[#D81B60] hover:from-[#A31163] hover:to-[#C11776] text-white shadow-lg shadow-[#C11776]/40 border border-white/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-2 group"
          >
            <Award className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
            <span>Mi Constancia</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </nav>
      </header>

      {/* ========================================================================= */}
      {/* 2. HERO PRINCIPAL: CELEBRACIÓN Y AGRADECIMIENTO                          */}
      {/* ========================================================================= */}
      <section className="relative z-20 w-full px-4 sm:px-8 pt-8 sm:pt-14 md:pt-18 pb-10 sm:pb-14 flex flex-col items-center text-center max-w-5xl mx-auto">

        {/* Pastilla Luminosa de Reconocimiento */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 shadow-lg shadow-black/5 text-xs sm:text-sm font-tech font-bold uppercase tracking-wider text-emerald-100 mb-6 animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>¡Misión Cumplida! Gracias por ser parte del cambio</span>
          <Heart className="w-3.5 h-3.5 text-[#FF2E93] fill-[#FF2E93]" />
        </div>

        {/* Título de Impacto en Dos Líneas */}
        <div className="relative group select-none max-w-4xl">
          <div className="absolute -inset-x-8 -inset-y-4 bg-gradient-to-r from-emerald-500/20 via-[#C11776]/25 to-amber-500/20 blur-3xl rounded-3xl pointer-events-none -z-10 opacity-70"></div>

          <h1 className="font-display font-black text-5xl min-[420px]:text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-[0.9] uppercase drop-shadow-lg">
            <span className="block bg-gradient-to-r from-white via-white to-emerald-200 bg-clip-text text-transparent filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]">
              SEMBRAMOS IDEAS,
            </span>
            <span className="block bg-gradient-to-r from-pink-200 via-[#FF2E93] to-amber-200 bg-clip-text text-transparent filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
              COSECHAMOS FUTURO
              <span className="inline-block text-[#C11776] ml-1">.</span>
            </span>
          </h1>
        </div>

        {/* Mensaje de Gratitud con Redacción Inspiradora y Humana */}
        <div className="mt-6 sm:mt-8 max-w-3xl">
          <p className="font-tech text-sm sm:text-base md:text-lg font-bold text-white/95 uppercase tracking-wider flex items-center justify-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#C11776]"></span>
            HACKATHON DE INNOVACIÓN AGRÍCOLA & BIOECONOMÍA
            <span className="w-2 h-2 rounded-full bg-[#C11776]"></span>
          </p>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-sans leading-relaxed font-normal">
            Queremos expresar nuestro más sincero <strong className="text-white font-bold underline decoration-amber-400 decoration-2 underline-offset-4">agradecimiento a cada participante, equipo, mentor, jurado y aliado</strong> por haber hecho posible el <span className="font-bold text-white">AgroTech Challenge 2026</span>. Demostraron que el talento, la tecnología y el trabajo en equipo son las semillas más poderosas para transformar la agricultura de nuestro país.
          </p>
        </div>

        {/* Botones de Acción Inmediata (Llamativos y Claros) */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          {/* Botón Principal: Ir al Certificado */}
          <button
            onClick={onCertificateClick}
            className="w-full sm:w-auto rounded-full py-4 px-8 font-bold text-base sm:text-lg bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-stone-950 shadow-xl shadow-amber-500/30 border border-amber-200/60 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-3 group"
          >
            <Award className="w-5 h-5 text-stone-950 group-hover:rotate-12 transition-transform" />
            <span>Encontrar Mi Certificado Oficial</span>
          </button>

          {/* Botón Secundario: Aliados */}
          <button
            onClick={onAlliesClick}
            className="w-full sm:w-auto rounded-full py-4 px-7 font-semibold text-sm sm:text-base bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md shadow-lg shadow-black/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2.5"
          >
            <Users className="w-4 h-4 text-emerald-200" />
            <span>Ver Aliados Estratégicos</span>
          </button>
        </div>

        {/* Cifras Clave & Resumen de Impacto de la Hackathon */}
        <div className="mt-12 pt-8 border-t border-white/20 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-tech">

          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
            <span className="block text-2xl sm:text-3xl md:text-4xl font-bold font-display text-white uppercase tracking-wide">
              +12 Horas
            </span>
            <span className="text-xs sm:text-sm text-emerald-200 uppercase font-medium mt-1 block">
              De Desarrollo Intensivo
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
            <span className="block text-2xl sm:text-3xl md:text-4xl font-bold font-display text-white uppercase tracking-wide">
              Impacto Real
            </span>
            <span className="text-xs sm:text-sm text-pink-200 uppercase font-medium mt-1 block">
              Prototipos para el Agro
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
            <span className="block text-2xl sm:text-3xl md:text-4xl font-bold font-display text-white uppercase tracking-wide">
              9 Aliados
            </span>
            <span className="text-xs sm:text-sm text-emerald-200 uppercase font-medium mt-1 block">
              Ecosistema Integrado
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
            <span className="block text-2xl sm:text-3xl md:text-4xl font-bold font-display text-amber-300 uppercase tracking-wide">
              Oficial
            </span>
            <span className="text-xs sm:text-sm text-amber-100 uppercase font-medium mt-1 block">
              Certificación Lista
            </span>
          </div>

        </div>

        {/* Flecha indicadora hacia el certificado */}
        <div className="mt-8 flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors cursor-pointer" onClick={onCertificateClick}>
          <span className="text-xs font-tech uppercase tracking-widest font-semibold">Bajar a certificados</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>

      </section>

    </div>
  );
}
