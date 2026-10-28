import { useState, useEffect } from 'react';
import { Award, Leaf, ExternalLink, ArrowUp, Sparkles, Heart } from 'lucide-react';
import { TopographicBackground } from './components/TopographicBackground';
import { HeroGratitude } from './components/HeroGratitude';
import { CertificateHub } from './components/CertificateHub';
import { GratitudePillars } from './components/GratitudePillars';
import { AlliesMarquee } from './components/AlliesMarquee';
import { Toast } from './components/Toast';

export default function App() {
  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [isToastOpen, setIsToastOpen] = useState(false);

  // Pantalla de Carga Inicial (Preloader)
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPreloaderMounted, setIsPreloaderMounted] = useState(true);

  // Seguimiento de Scroll
  const [scrollY, setScrollY] = useState(0);

  const driveUrl = "https://drive.google.com/drive/folders/1G8DzbBDR40WGdNr2AGvQTFpNRQgSaCF6?usp=sharing";

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1200);

    const unmountTimer = setTimeout(() => {
      setIsPreloaderMounted(false);
    }, 1800);

    return () => {
      clearTimeout(timer);
      clearTimeout(unmountTimer);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastOpen(true);
  };

  const scrollToCertificates = () => {
    const el = document.getElementById('certificados');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAllies = () => {
    const el = document.getElementById('aliados');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-white flex flex-col font-sans bg-[#13330c] selection:bg-[#C11776] selection:text-white relative overflow-x-hidden">

      {/* Fondo Dinámico con Curvas de Nivel Topográficas de Campo */}
      <TopographicBackground />

      {/* ========================================================================= */}
      {/* PRELOADER ELEGANTE: CELEBRACIÓN Y TRANSICIÓN                              */}
      {/* ========================================================================= */}
      {isPreloaderMounted && (
        <div
          className={`fixed inset-0 z-50 bg-gradient-to-b from-[#3E9422] via-[#1E4B14] to-[#13330c] flex flex-col items-center justify-center transition-opacity duration-700 ease-out px-4 select-none ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
        >
          <div className="absolute inset-0 pointer-events-none agro-texture-overlay opacity-80"></div>

          <div className="relative z-10 flex flex-col items-center max-w-sm sm:max-w-md w-full text-center">
            {/* Logo Oficial con Resplandor */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 shadow-2xl shadow-black/50 border border-white/80 flex items-center justify-center mb-5 animate-pulse">
              <img
                src="/PERU%20TECH%20WEEK.png"
                alt="Logo Oficial Peru Tech Week - AgroTech Challenge"
                className="h-20 sm:h-28 md:h-32 w-auto max-w-full object-contain"
                loading="eager"
              />
            </div>

            {/* Subtítulo de Cierre & Progreso */}
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span className="font-tech text-xs sm:text-sm tracking-widest uppercase text-white font-bold">
                AgroTech Challenge 2026 • Edición Concluida
              </span>
            </div>

            {/* Barra de Carga */}
            <div className="w-48 sm:w-56 h-1.5 bg-white/20 rounded-full overflow-hidden relative shadow-inner">
              <div className="h-full bg-gradient-to-r from-amber-400 via-[#C11776] to-[#4CA626] rounded-full animate-marquee-infinite w-[200%]"></div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isOpen={isToastOpen}
        onClose={() => setIsToastOpen(false)}
      />

      {/* ========================================================================= */}
      {/* NAVBAR STICKY FLOTANTE AL HACER SCROLL                                   */}
      {/* ========================================================================= */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 bg-[#13330c]/90 backdrop-blur-md border-b border-white/20 py-2.5 shadow-lg shadow-black/20 transition-all duration-300 w-full ${scrollY > 120
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
          }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={scrollToTop}>
            <div className="bg-white rounded-full p-1 shadow-sm w-7 h-7 sm:w-8 sm:h-8 flex justify-center items-center shrink-0 overflow-hidden border border-white/80">
              <img
                src="/PERU%20TECH%20WEEK.png"
                alt="Logo Oficial Peru Tech Week"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-display text-lg sm:text-xl tracking-tight text-white uppercase">
              AgroTech <span className="text-[#C11776]">Challenge 2026</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={scrollToAllies}
              className="hidden sm:inline-flex text-xs font-tech font-bold uppercase tracking-wider text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              Aliados
            </button>

            <a
              href={driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full py-1.5 px-4 sm:px-5 font-bold text-xs sm:text-sm bg-gradient-to-r from-[#C11776] to-[#D81B60] hover:from-[#A31163] hover:to-[#C11776] text-white shadow-md shadow-[#C11776]/40 border border-white/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Ver Certificados</span>
              <ExternalLink className="w-3 h-3 text-white/80" />
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. SECCIÓN HERO: AGRADECIMIENTO, TRIUNFO & MÉTRICAS                     */}
      {/* ========================================================================= */}
      <HeroGratitude
        onCertificateClick={scrollToCertificates}
        onAlliesClick={scrollToAllies}
      />

      {/* ========================================================================= */}
      {/* 2. SECCIÓN PRINCIPAL: HUB DE CERTIFICADOS OFICIALES (GOOGLE DRIVE)       */}
      {/* ========================================================================= */}
      <CertificateHub onCopySuccess={showToast} />

      {/* ========================================================================= */}
      {/* 3. SECCIÓN DE RECONOCIMIENTO: PILARES DE LA HACKATHON                    */}
      {/* ========================================================================= */}
      <GratitudePillars />

      {/* ========================================================================= */}
      {/* 4. SECCIÓN DE ALIADOS ESTRATÉGICOS (MANTENIDOS Y DESTACADOS)            */}
      {/* ========================================================================= */}
      <AlliesMarquee />

      {/* ========================================================================= */}
      {/* 5. FOOTER CONTEXTUAL & CRÉDITOS                                          */}
      {/* ========================================================================= */}
      <footer className="w-full bg-[#0d2208]/80 backdrop-blur-md border-t border-white/15 py-10 px-4 sm:px-8 mt-12 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Identidad Footer */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="bg-white rounded-full p-1.5 shadow-sm w-9 h-9 flex justify-center items-center shrink-0 border border-white/80">
              <img
                src="/PERU%20TECH%20WEEK.png"
                alt="Logo Oficial Peru Tech Week"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="font-display font-black text-xl text-white tracking-wide uppercase">
                  AGROTECH CHALLENGE 2026
                </span>
                <span className="text-[10px] font-tech font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-500/30">
                  Oficial
                </span>
              </div>
              <p className="text-xs text-white/70 font-sans mt-0.5">
                Hackathon de Innovación Agrícola desarrollada en el marco de <strong>PERU TECH WEEK</strong> • Trujillo, Perú.
              </p>
            </div>
          </div>

          {/* Enlaces de Créditos & Creadores */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-xs font-tech text-white/80">
            <div className="flex items-center gap-1.5 text-white/60">
              <span>Desarrollado con</span>
              <Heart className="w-3.5 h-3.5 text-[#FF2E93] fill-[#FF2E93]" />
              <span>por:</span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/AxelC2code"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-amber-300 border border-white/20 transition-all font-bold"
              >
                AxelC2code
              </a>
            </div>
          </div>

        </div>

        {/* Línea final de derechos */}
        <div className="max-w-6xl mx-auto mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-tech text-white/50 gap-2">
          <div className="flex items-center gap-1.5">
            <Leaf className="w-3 h-3 text-[#3E9422]" />
            <span>© 2026 AgroTech Challenge. Todos los derechos reservados.</span>
          </div>
          <span>Impulsando la bioeconomía y el agro del futuro 🌱</span>
        </div>
      </footer>

      {/* Botón flotante para volver arriba */}
      {scrollY > 400 && (
        <button
          onClick={scrollToTop}
          aria-label="Volver al inicio"
          className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
