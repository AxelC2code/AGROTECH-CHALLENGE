import { useState, useEffect, useRef } from 'react';
import { Camera, Download, AlertCircle } from 'lucide-react';
import { MARCO, abrirFoto, dibujarVistaPrevia, descargarPng, cargarRecursos } from '../lib/frame';

export function FrameMaker() {
  const [nombre, setNombre] = useState('');
  const [foto, setFoto] = useState<ImageBitmap | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const fotoRef = useRef<ImageBitmap | null>(null);

  // Mantener fotoRef actualizado y limpiar memoria al desmontar
  useEffect(() => {
    fotoRef.current = foto;
  }, [foto]);

  useEffect(() => {
    return () => {
      if (fotoRef.current) {
        fotoRef.current.close();
      }
    };
  }, []);

  // Pausar video si el usuario tiene prefers-reduced-motion activo
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches && videoRef.current) {
      videoRef.current.pause();
    }

    const handleChange = (e: MediaQueryListEvent) => {
      if (!videoRef.current) return;
      if (e.matches) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => { });
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Dibujar en el canvas la vista previa transparente cada vez que cambia la foto o el nombre
  useEffect(() => {
    let isMounted = true;

    cargarRecursos().then(() => {
      if (isMounted && canvasRef.current) {
        dibujarVistaPrevia(canvasRef.current, { foto, nombre });
      }
    });

    return () => {
      isMounted = false;
    };
  }, [foto, nombre]);

  const handleFotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const bitmap = await abrirFoto(file);
      setFoto((prev) => {
        if (prev) {
          prev.close();
        }
        return bitmap;
      });
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('No pudimos abrir esa imagen. Prueba con una foto JPG o PNG.');
      }
    } finally {
      // Vaciar el valor del input para poder volver a seleccionar el mismo archivo
      e.target.value = '';
    }
  };

  const puedeDescargar = Boolean(foto && nombre.trim().length > 0);

  const handleDownload = async () => {
    if (!puedeDescargar) return;
    setError(null);
    setIsDownloading(true);

    try {
      await descargarPng({ foto, nombre });
    } catch {
      setError('No se pudo descargar. Inténtalo otra vez.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="marco"
      aria-labelledby="marco-title"
      className="relative overflow-hidden mt-14 rounded-3xl bg-white/10 backdrop-blur-md border border-white/25 shadow-lg shadow-black/5 p-6 sm:p-10 lg:p-12 text-white"
    >
      {/* Fondos sutiles con resplandor para dar volumen y profundidad */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-tr from-[#4CA626]/20 via-[#4CA626]/10 to-transparent rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 bg-gradient-to-br from-[#C11776]/15 to-transparent rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* Columna Izquierda (lg:col-span-7): Encabezado + Pasos + Panel de Control bien aprovechado */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-7 sm:gap-8 lg:gap-9 w-full max-w-2xl mx-auto lg:mx-0">
          {/* Bloque 1: Títulos con mayor escala e impacto */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <h2
              id="marco-title"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-display uppercase tracking-tight text-white leading-[1.05]"
            >
              <span className="inline sm:hidden">Crea tu credencial y compártela</span>
              <span className="hidden sm:inline">Crea tu credencial y comparte con tu comunidad que ya formas parte de AgroTech Challenge</span>
              <span className="text-[#C11776] ml-1.5">.</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-white/85 font-sans max-w-xl leading-relaxed">
              Sube tu foto, escribe tu nombre y descarga tu marco en PNG para compartirlo en tus redes.
            </p>
          </div>

          {/* Bloque 2: Pasos tecnológicos */}
          <div className="flex flex-col gap-3.5 sm:gap-4">
            <div className="flex items-center gap-3.5">
              <span className="bg-white/15 border border-white/30 font-tech text-white flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-xs shadow-sm">
                1
              </span>
              <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed">
                Sube tu mejor foto de perfil.
              </p>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="bg-white/15 border border-white/30 font-tech text-white flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-xs shadow-sm">
                2
              </span>
              <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed">
                Ingresa tu nombre o apodo.
              </p>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="bg-white/15 border border-white/30 font-tech text-white flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-xs shadow-sm">
                3
              </span>
              <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed">
                Descarga y únete al desafío en redes.
              </p>
            </div>
          </div>

          {/* Bloque 3: Tarjeta Glassmorphism (Panel de Control) */}
          <div className="p-5 sm:p-6 lg:p-7 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col gap-4 shadow-xl">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nombre-marco"
                className="text-xs font-bold text-white font-tech uppercase tracking-wider"
              >
                Tu nombre
              </label>
              <input
                id="nombre-marco"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Ana Torres"
                maxLength={MARCO.maxLetras}
                autoComplete="name"
                className="w-full px-4 py-3 rounded-2xl text-sm bg-white/95 text-gray-900 placeholder:text-gray-400 font-sans border border-white/80 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20 shadow-sm outline-none transition-all"
              />
            </div>

            <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFotoChange}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-full py-3 px-6 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-sans text-sm font-semibold transition-colors shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <Camera className="w-4 h-4" />
                <span>{foto ? 'Cambiar foto' : 'Subir foto'}</span>
              </button>

              <button
                type="button"
                disabled={!puedeDescargar || isDownloading}
                onClick={handleDownload}
                className={`w-full rounded-full py-3 px-6 font-sans font-semibold text-sm text-white shadow-lg shadow-pink-900/20 border border-white/20 transition-colors flex items-center justify-center gap-2 ${puedeDescargar && !isDownloading
                  ? 'bg-[#C11776] hover:bg-[#A31163] hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
                  : 'bg-[#C11776]/50 opacity-60 cursor-not-allowed'
                  }`}
              >
                <Download className="w-4 h-4" />
                <span>{isDownloading ? 'Generando...' : 'Descargar PNG'}</span>
              </button>
            </div>

            {error && (
              <div role="alert" className="text-red-300 text-xs font-sans flex items-center gap-1.5 -mt-1">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Columna Derecha (lg:col-span-5): Vista previa centrada con proporción óptima */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
          <div className="relative w-full max-w-[420px] lg:max-w-none aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/15">
            <video
              ref={videoRef}
              src={MARCO.video}
              poster={MARCO.plantilla}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <canvas
              ref={canvasRef}
              width={MARCO.ancho}
              height={MARCO.alto}
              role="img"
              aria-label="Vista previa de tu marco"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
