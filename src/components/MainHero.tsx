import { useState } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  Share2,
  FolderOpen,
  Sparkles,
  Maximize2,
  ShieldCheck,
  Clock,
  Users,
  Sprout,
  Award
} from 'lucide-react';

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.02 2.6c.13.17 1.77 2.7 4.28 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29" />
    </svg>
  );
}

interface MainHeroProps {
  driveUrl: string;
  whatsappUrl: string;
  onCopySuccess: (msg: string) => void;
}

export function MainHero({ driveUrl, whatsappUrl, onCopySuccess }: MainHeroProps) {
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showImageZoom, setShowImageZoom] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);

  const linkedInPostText = `¡Culminé con éxito mi participación en el AgroTech Challenge 2026 de PERU TECH WEEK! 🌱🚀

Desarrollamos soluciones tecnológicas para impulsar la agricultura y la bioeconomía en nuestro país.

#AgroTech2026 #PeruTechWeek #InnovacionAgricola #Hackathon`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(driveUrl);
      setCopied(true);
      onCopySuccess("¡Enlace de Google Drive copiado!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onCopySuccess("Enlace: " + driveUrl);
    }
  };

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(linkedInPostText);
      setCopiedPost(true);
      onCopySuccess("¡Texto copiado para publicar!");
      setTimeout(() => setCopiedPost(false), 2500);
    } catch {
      onCopySuccess("Selecciona el texto para copiarlo");
    }
  };

  const handleOpenLinkedInShare = () => {
    const shareUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(linkedInPostText)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative w-full pt-28 sm:pt-36 pb-16 px-4 sm:px-8 z-20 max-w-6xl mx-auto flex flex-col items-center text-center">
      
      {/* Eyebrow Pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-tech font-bold uppercase tracking-wider text-emerald-300 mb-6 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        <span>PERU TECH WEEK • EDICIÓN CONCLUIDA</span>
      </div>

      {/* Hero Headline (Clean, Powerful, Minimal) */}
      <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight uppercase leading-[0.92] text-white select-none max-w-4xl">
        <span className="block bg-gradient-to-r from-white via-white to-emerald-200 bg-clip-text text-transparent filter drop-shadow-sm">
          SEMBRAMOS IDEAS,
        </span>
        <span className="block bg-gradient-to-r from-pink-200 via-[#FF2E93] to-amber-200 bg-clip-text text-transparent">
          COSECHAMOS FUTURO.
        </span>
      </h1>

      {/* 1-Sentence Purpose Subtitle */}
      <p className="mt-5 text-base sm:text-lg md:text-xl text-white/80 max-w-2xl font-sans font-normal leading-relaxed">
        ¡Gracias por haber participado en el <strong>AgroTech Challenge 2026</strong>! Tu constancia oficial de participación ya se encuentra disponible para descarga.
      </p>

      {/* ========================================================================= */}
      {/* MÉTRICAS CLAVE DEL EVENTO (DISEÑO GLASSMORPHISM MINIMALISTA)              */}
      {/* ========================================================================= */}
      <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl font-tech">
        
        {/* Horas de Hackathon */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-center flex flex-col items-center justify-center transition-all hover:bg-white/15">
          <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-bold uppercase mb-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Hackathon</span>
          </div>
          <span className="block text-2xl sm:text-3xl md:text-4xl font-black font-display text-white tracking-tight uppercase">
            +12 Horas
          </span>
          <span className="text-[10px] sm:text-xs text-white/70 font-sans mt-0.5">
            Desarrollo intensivo
          </span>
        </div>

        {/* Aliados Oficiales */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-center flex flex-col items-center justify-center transition-all hover:bg-white/15">
          <div className="flex items-center gap-1.5 text-pink-300 text-xs font-bold uppercase mb-1">
            <Users className="w-3.5 h-3.5" />
            <span>Ecosistema</span>
          </div>
          <span className="block text-2xl sm:text-3xl md:text-4xl font-black font-display text-white tracking-tight uppercase">
            9 Aliados
          </span>
          <span className="text-[10px] sm:text-xs text-white/70 font-sans mt-0.5">
            Comunidades y empresas
          </span>
        </div>

        {/* Proyectos de Impacto */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-center flex flex-col items-center justify-center transition-all hover:bg-white/15">
          <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-bold uppercase mb-1">
            <Sprout className="w-3.5 h-3.5" />
            <span>Soluciones</span>
          </div>
          <span className="block text-2xl sm:text-3xl md:text-4xl font-black font-display text-white tracking-tight uppercase">
            Impacto Real
          </span>
          <span className="text-[10px] sm:text-xs text-white/70 font-sans mt-0.5">
            Para el agro peruano
          </span>
        </div>

        {/* Constancias Oficiales */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-center flex flex-col items-center justify-center transition-all hover:bg-white/15">
          <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase mb-1">
            <Award className="w-3.5 h-3.5" />
            <span>Certificación</span>
          </div>
          <span className="block text-2xl sm:text-3xl md:text-4xl font-black font-display text-amber-300 tracking-tight uppercase">
            Oficial
          </span>
          <span className="text-[10px] sm:text-xs text-amber-100/80 font-sans mt-0.5">
            Constancias emitidas
          </span>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* SHOWCASE CENTRAL DE LA CONSTANCIA (DISEÑO MINIMALISTA Y DIRECTO)           */}
      {/* ========================================================================= */}
      <div className="mt-8 sm:mt-10 w-full rounded-3xl bg-white/95 text-[#1E4B14] p-5 sm:p-8 md:p-10 shadow-2xl shadow-green-950/40 border border-white/80 backdrop-blur-2xl text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Columna Izquierda: Vista de la Constancia */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              onClick={() => setShowImageZoom(true)}
              className="relative w-full rounded-2xl overflow-hidden bg-stone-100 p-2 border-2 border-amber-300/80 shadow-xl shadow-amber-950/10 group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
              title="Clic para ampliar constancia oficial"
            >
              {/* Badge flotante */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 text-[#1E4B14] shadow-sm text-[10px] font-tech font-bold uppercase border border-amber-300/50">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>Modelo Oficial</span>
              </div>

              {/* Botón lupa */}
              <div className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/60 text-white shadow-md hover:bg-black/80 transition-colors">
                <Maximize2 className="w-3 h-3" />
              </div>

              {/* Imagen */}
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-white flex items-center justify-center">
                <img
                  src="/constancia-participacion.png"
                  alt="Constancia Oficial de Participación - AgroTech Challenge 2026"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
              </div>

              {/* Pie */}
              <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-tech text-gray-500">
                <span className="flex items-center gap-1 text-[#3E9422] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Oficial
                </span>
                <span>Resolución Alta Calidad</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Acciones Inmediatas */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            <span className="text-xs font-tech font-bold uppercase tracking-wider text-[#C11776] mb-1">
              Google Drive Compartido
            </span>

            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1E4B14] uppercase tracking-tight leading-none">
              Constancias de Participación
            </h2>

            {/* Checklist conciso de 3 puntos */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-tech font-semibold text-gray-700">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                ✓ PDF de Alta Resolución
              </span>
              <span className="px-3 py-1 rounded-full bg-pink-50 text-[#C11776] border border-pink-200">
                ✓ Válido para CV & LinkedIn
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                ✓ Acceso Inmediato
              </span>
            </div>

            {/* MEGA BOTÓN DIRECTO */}
            <div className="mt-6 w-full flex flex-col gap-3">
              <a
                href={driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#C11776] via-[#D81B60] to-[#C11776] hover:from-[#A31163] hover:to-[#A31163] text-white font-bold text-base sm:text-lg shadow-xl shadow-[#C11776]/35 border border-white/20 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 cursor-pointer group"
              >
                <FolderOpen className="w-6 h-6 text-amber-300 group-hover:rotate-6 transition-transform" />
                <span>Abrir Carpeta de Constancias en Drive</span>
                <ExternalLink className="w-5 h-5 text-white/80 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              {/* Botones Secundarios */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
                <button
                  onClick={handleCopyLink}
                  className="py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#1E4B14] font-tech font-bold text-xs sm:text-sm border border-gray-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700">¡Enlace Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gray-600" />
                      <span>Copiar Enlace</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setShowShareModal(true)}
                  className="py-2.5 px-4 rounded-xl bg-[#0077B5]/10 hover:bg-[#0077B5]/20 text-[#0077B5] font-tech font-bold text-xs sm:text-sm border border-[#0077B5]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#0077B5]" />
                  <span>Compartir en LinkedIn</span>
                </button>
              </div>
            </div>

            {/* SOPORTE DIRECTO WHATSAPP (Sleek Capsule) */}
            <div className="mt-5 pt-4 border-t border-gray-100 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-stone-50/80 p-3.5 rounded-2xl border border-gray-200/60">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#25D366]/20 text-[#25D366] shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-tech font-bold text-xs uppercase text-[#1E4B14]">
                    ¿Necesitas corregir tu nombre o constancia?
                  </p>
                  <p className="text-[11px] text-gray-500 font-sans">
                    Escríbenos por WhatsApp y te ayudamos de inmediato.
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-stone-950 font-tech font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md flex items-center gap-1.5 shrink-0 hover:scale-105 active:scale-95 cursor-pointer self-stretch sm:self-auto justify-center"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Soporte</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL ZOOM CONSTANCIA                                                    */}
      {/* ========================================================================= */}
      {showImageZoom && (
        <div
          onClick={() => setShowImageZoom(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl overflow-hidden cursor-default"
          >
            <div className="flex items-center justify-between pb-2.5 px-2 border-b border-gray-100">
              <span className="font-display font-black text-base sm:text-lg uppercase text-[#1E4B14]">
                Constancia Oficial - AgroTech Challenge 2026
              </span>
              <button
                onClick={() => setShowImageZoom(false)}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <div className="mt-2 overflow-hidden rounded-xl bg-stone-50">
              <img
                src="/constancia-participacion.png"
                alt="Constancia Oficial Ampliada"
                className="w-full h-auto object-contain max-h-[75vh]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL LINKEDIN                                                           */}
      {/* ========================================================================= */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl text-[#1E4B14] border border-gray-100">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#0077B5]/15 text-[#0077B5]">
                  <LinkedInIcon className="w-4 h-4" />
                </div>
                <h4 className="font-display font-black text-lg text-[#1E4B14] uppercase">
                  Compartir en LinkedIn
                </h4>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-600 font-sans mb-3">
              Copia este texto para publicar tu constancia en LinkedIn:
            </p>

            <textarea
              readOnly
              value={linkedInPostText}
              rows={4}
              className="w-full text-xs font-sans bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-700 select-all focus:outline-none"
            />

            <div className="mt-4 flex gap-2">
              <button
                onClick={handleCopyPost}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#1E4B14] font-tech font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedPost ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPost ? '¡Copiado!' : 'Copiar'}</span>
              </button>

              <button
                onClick={handleOpenLinkedInShare}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#0077B5] hover:bg-[#005f93] text-white font-tech font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>Publicar</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
