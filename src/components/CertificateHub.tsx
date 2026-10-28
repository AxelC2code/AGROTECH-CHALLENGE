import { useState } from 'react';
import {
  Award,
  ExternalLink,
  Copy,
  Check,
  Share2,
  FolderOpen,
  FileCheck2,
  Sparkles,
  Maximize2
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

interface CertificateHubProps {
  onCopySuccess: (msg: string) => void;
}

export function CertificateHub({ onCopySuccess }: CertificateHubProps) {
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showImageZoom, setShowImageZoom] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);

  const driveUrl = "https://drive.google.com/drive/folders/1G8DzbBDR40WGdNr2AGvQTFpNRQgSaCF6?usp=sharing";

  // WhatsApp directo con Axel Castro (983713507)
  const whatsappNumber = "51983713507";
  const whatsappDefaultMsg = encodeURIComponent("Hola Axel, quiero arreglar mi constancia del AgroTech Challenge 2026.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappDefaultMsg}`;

  const linkedInPostText = `¡Muy emocionado de compartir que culminé con éxito mi participación en el AgroTech Challenge 2026 en el marco de PERU TECH WEEK! 🌱🚀

Durante este reto intensivo, desarrollamos soluciones tecnológicas orientadas a revolucionar la agricultura y la bioeconomía de nuestro país con innovación, trabajo en equipo y pasión.

Agradezco a los organizadores, mentores y aliados estratégicos por este gran espacio de aprendizaje y desarrollo.

#AgroTechChallenge #PeruTechWeek #InnovacionAgricola #Hackathon #AgroTech #TechPeru`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(driveUrl);
      setCopied(true);
      onCopySuccess("¡Enlace de Google Drive copiado al portapapeles!");
      setTimeout(() => setCopied(false), 3000);
    } catch {
      onCopySuccess("Enlace: " + driveUrl);
    }
  };

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(linkedInPostText);
      setCopiedPost(true);
      onCopySuccess("¡Texto para redes copiado con éxito!");
      setTimeout(() => setCopiedPost(false), 3000);
    } catch {
      onCopySuccess("Selecciona el texto para copiarlo");
    }
  };

  const handleOpenLinkedInShare = () => {
    const shareUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(linkedInPostText)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="certificados" className="relative w-full py-12 sm:py-20 px-4 sm:px-8 z-20">

      {/* Contenedor Principal Centrado con Iluminación Orgánica y Dorada */}
      <div className="max-w-5xl mx-auto">

        {/* Cabecera de la Sección */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40 text-xs font-tech font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
            <Award className="w-4 h-4 text-amber-300" />
            <span>Descarga tu Reconocimiento Oficial</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white drop-shadow-md">
            TU CONSTANCIA ESTÁ <span className="text-amber-400">LISTA</span>.
          </h2>

          <p className="mt-3 text-base sm:text-lg text-white/85 max-w-2xl mx-auto font-sans leading-relaxed">
            Reconocemos tu esfuerzo, ingenio y dedicación. Todas las constancias oficiales de los participantes del <strong>AgroTech Challenge 2026</strong> se encuentran organizadas y listas para su descarga en la carpeta oficial de Google Drive.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* TARJETA PRINCIPAL (FOTO OFICIAL DE LA CONSTANCIA + ACCIONES DIRECTAS)    */}
        {/* ========================================================================= */}
        <div className="relative rounded-3xl bg-white/95 text-[#1E4B14] p-6 sm:p-8 md:p-10 shadow-2xl shadow-green-950/40 border border-white/80 backdrop-blur-xl overflow-hidden">

          {/* Acento decorativo superior con colores oficiales */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#3E9422] via-[#C11776] to-amber-400"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* COLUMNA IZQUIERDA: FOTO OFICIAL DE LA CONSTANCIA (5 Columnas) */}
            <div className="lg:col-span-5 flex flex-col items-center">

              <div
                onClick={() => setShowImageZoom(true)}
                className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-stone-100 to-amber-50/50 p-2 sm:p-2.5 border-2 border-amber-300/80 shadow-2xl shadow-amber-950/15 group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-amber-900/25"
                title="Haz clic para ampliar la constancia oficial"
              >

                {/* Badge Superior Flotante */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#1E4B14] shadow-md border border-amber-300/60 text-[11px] font-tech font-bold uppercase backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Modelo Oficial</span>
                </div>

                {/* Botón flotante para ver en grande */}
                <div className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-black/60 text-white shadow-md hover:bg-black/80 transition-colors backdrop-blur-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Contenedor de la Imagen Oficial */}
                <div className="relative overflow-hidden rounded-xl bg-white shadow-inner aspect-[4/3] flex items-center justify-center">
                  <img
                    src="/constancia-participacion.png"
                    alt="Constancia Oficial de Participación - AgroTech Challenge 2026"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />

                  {/* Overlay gradiente al pasar cursor */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3.5">
                    <span className="text-white text-xs font-tech font-bold uppercase tracking-wider bg-[#1E4B14]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 flex items-center gap-1.5 shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                      Clic para ampliar imagen
                    </span>
                  </div>
                </div>

                {/* Pie explicativo de la constancia */}
                <div className="pt-2.5 pb-1 px-2 flex items-center justify-between text-xs font-tech text-gray-600">
                  <span className="flex items-center gap-1 text-[#3E9422] font-bold">
                    <FileCheck2 className="w-4 h-4 text-[#3E9422]" /> Constancia Oficial
                  </span>
                  <span className="text-[11px] text-gray-500 font-semibold">
                    PDF en Alta Resolución
                  </span>
                </div>

              </div>

              <span className="text-[11px] font-tech text-gray-500 mt-2 block text-center">
                * Diseño emitido y firmado por el comité organizador
              </span>

            </div>

            {/* COLUMNA DERECHA: CTA PRINCIPAL Y ACCIONES DIRECTAS (7 Columnas) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#1E4B14] text-xs font-tech font-bold uppercase mb-2.5">
                <span className="w-2 h-2 rounded-full bg-[#3E9422] animate-ping"></span>
                <span>Carpeta Compartida Oficial</span>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1E4B14] uppercase tracking-tight leading-tight">
                Encuentra y Descarga tu Constancia
              </h3>

              <p className="mt-2 text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
                Ingresa directamente a la carpeta pública de Google Drive donde hemos organizado y subido las constancias de participación para todos los miembros registrados en formato PDF e imagen de alta resolución.
              </p>

              {/* CAJA DEL ENLACE DIRECTO CON MEGA-BOTÓN */}
              <div className="mt-6 w-full flex flex-col gap-3">

                {/* BOTÓN HERO: ABRIR EN GOOGLE DRIVE */}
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

                {/* BOTONES SECUNDARIOS: COPIAR ENLACE & COMPARTIR EN LINKEDIN */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">

                  {/* Copiar Enlace */}
                  <button
                    onClick={handleCopyLink}
                    className="py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#1E4B14] font-tech font-bold text-xs sm:text-sm border border-gray-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-700">¡Enlace Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-gray-600" />
                        <span>Copiar Enlace de Drive</span>
                      </>
                    )}
                  </button>

                  {/* Compartir Logro */}
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="py-3 px-4 rounded-xl bg-[#0077B5]/10 hover:bg-[#0077B5]/20 text-[#0077B5] font-tech font-bold text-xs sm:text-sm border border-[#0077B5]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4 text-[#0077B5]" />
                    <span>Compartir en LinkedIn</span>
                  </button>

                </div>

              </div>

              {/* PASOS RÁPIDOS PARA UBICARLO (UX Guideline) */}
              <div className="mt-6 pt-5 border-t border-gray-200 w-full">
                <span className="text-xs font-tech font-bold uppercase tracking-wider text-gray-500 block mb-3">
                  ¿Cómo descargar tu constancia en 3 pasos?
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                  <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                    <span className="w-5 h-5 rounded-full bg-[#3E9422] text-white text-[10px] font-bold font-tech flex items-center justify-center shrink-0">
                      1
                    </span>
                    <p className="text-xs text-gray-600 font-sans">
                      Haz clic en <strong>"Abrir Carpeta"</strong> para ir a Google Drive.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                    <span className="w-5 h-5 rounded-full bg-[#3E9422] text-white text-[10px] font-bold font-tech flex items-center justify-center shrink-0">
                      2
                    </span>
                    <p className="text-xs text-gray-600 font-sans">
                      Busca tu <strong>nombre</strong> en la lista de constancias.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                    <span className="w-5 h-5 rounded-full bg-[#3E9422] text-white text-[10px] font-bold font-tech flex items-center justify-center shrink-0">
                      3
                    </span>
                    <p className="text-xs text-gray-600 font-sans">
                      Descárgala en PDF y <strong>¡presúmela en tus redes!</strong>
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* NOTA DE AYUDA / ASISTENCIA CON WHATSAPP DIRECTO A AXEL CASTRO             */}
        {/* ========================================================================= */}
        <div className="mt-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 text-white text-xs sm:text-sm shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] shrink-0">
              <WhatsAppIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-tech font-bold uppercase tracking-wider text-white">
                  Soporte de Constancias
                </p>
                <span className="rounded-full px-2 py-0.5 bg-[#25D366]/20 text-[#25D366] text-[10px] font-tech font-bold uppercase border border-[#25D366]/30">
                  WhatsApp Activo
                </span>
              </div>
              <p className="text-white/80 font-sans mt-0.5">
                ¿Necesitas corregir tu nombre, correo o algún dato en tu constancia? Escríbele por WhatsApp y te atenderemos de inmediato.
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full py-2.5 px-6 bg-[#25D366] hover:bg-[#20ba5a] text-stone-950 font-tech font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#25D366]/30 flex items-center gap-2 shrink-0 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-stone-950" />
            <span>Arreglar mi constancia</span>
            <ExternalLink className="w-3.5 h-3.5 text-stone-950/80" />
          </a>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* MODAL DE ZOOM / VISTA PREVIA COMPLETA DE LA CONSTANCIA                     */}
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
            <div className="flex items-center justify-between pb-3 px-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-[#3E9422]" />
                <span className="font-display font-black text-lg uppercase text-[#1E4B14]">
                  Constancia de Participación Oficial - AgroTech 2026
                </span>
              </div>
              <button
                onClick={() => setShowImageZoom(false)}
                className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl bg-stone-50">
              <img
                src="/constancia-participacion.png"
                alt="Constancia Oficial de Participación - Ampliada"
                className="w-full h-auto object-contain max-h-[75vh]"
              />
            </div>

            <div className="mt-3 pt-2 flex items-center justify-between text-xs font-tech text-gray-500 px-2">
              <span>Resolución oficial de emisión</span>
              <a
                href={driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C11776] hover:underline font-bold flex items-center gap-1"
              >
                <span>Descargar en Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL DE COMPARTIR EN LINKEDIN / REDES SOCIALES                          */}
      {/* ========================================================================= */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl text-[#1E4B14] border border-gray-100">

            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#0077B5]/15 text-[#0077B5]">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <h4 className="font-display font-black text-xl text-[#1E4B14] uppercase">
                  Comparte tu Logro en LinkedIn
                </h4>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 font-sans mb-3">
              Hemos preparado una plantilla lista para que presumas tu constancia y etiquetes a la organización en tu perfil:
            </p>

            <textarea
              readOnly
              value={linkedInPostText}
              rows={7}
              className="w-full text-xs sm:text-sm font-sans bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-700 select-all focus:outline-none"
            />

            <div className="mt-4 flex flex-col sm:flex-row items-center gap-2.5">
              <button
                onClick={handleCopyPost}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#1E4B14] font-tech font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedPost ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar Texto</span>
                  </>
                )}
              </button>

              <button
                onClick={handleOpenLinkedInShare}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#0077B5] hover:bg-[#005f93] text-white font-tech font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Publicar en LinkedIn</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
