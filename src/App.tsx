import { useState, useEffect } from 'react';
import { Sparkles, ArrowUp } from 'lucide-react';
import { TopographicBackground } from './components/TopographicBackground';
import { Navbar } from './components/Navbar';
import { MainHero } from './components/MainHero';
import { AlliesGrid } from './components/AlliesGrid';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [isToastOpen, setIsToastOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPreloaderMounted, setIsPreloaderMounted] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  // Enlace Oficial a la Carpeta de Google Drive
  const driveUrl = "https://drive.google.com/drive/folders/1S9YLF4vamw8pgX-FOzSJeXcMF6tT_Dsq?usp=sharing";

  // WhatsApp de Soporte (Axel Castro - 983713507)
  const whatsappNumber = "51983713507";
  const whatsappMsg = encodeURIComponent("Hola Axel, quiero arreglar mi constancia del AgroTech Challenge 2026.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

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
    }, 900);

    const unmountTimer = setTimeout(() => {
      setIsPreloaderMounted(false);
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(unmountTimer);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-white flex flex-col font-sans bg-[#0c1f09] selection:bg-[#C11776] selection:text-white relative overflow-x-hidden">
      
      {/* Fondo Topográfico Agrícola */}
      <TopographicBackground />

      {/* Preloader Rápido & Minimalista */}
      {isPreloaderMounted && (
        <div
          className={`fixed inset-0 z-50 bg-[#0c1f09] flex flex-col items-center justify-center transition-opacity duration-500 ease-out px-4 select-none ${
            isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="bg-white rounded-3xl p-5 shadow-2xl mb-4 animate-pulse">
              <img
                src="/PERU%20TECH%20WEEK.png"
                alt="Peru Tech Week"
                className="h-16 w-auto object-contain"
                loading="eager"
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-tech font-bold uppercase tracking-widest text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AgroTech Challenge 2026</span>
            </div>
          </div>
        </div>
      )}

      {/* Notificación Toast */}
      <Toast
        message={toastMessage}
        isOpen={isToastOpen}
        onClose={() => setIsToastOpen(false)}
      />

      {/* Navbar Minimalista */}
      <Navbar driveUrl={driveUrl} whatsappUrl={whatsappUrl} />

      {/* Hero Principal con Showcase de Constancia */}
      <MainHero
        driveUrl={driveUrl}
        whatsappUrl={whatsappUrl}
        onCopySuccess={showToast}
      />

      {/* Aliados Estratégicos (Grid Limpio) */}
      <AlliesGrid />

      {/* Footer Minimalista */}
      <Footer />

      {/* Botón flotante para volver arriba */}
      {scrollY > 300 && (
        <button
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}
