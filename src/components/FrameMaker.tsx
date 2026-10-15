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
        videoRef.current.play().catch(() => {});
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
      className="mt-14 rounded-3xl bg-white/10 backdrop-blur-md border border-white/25 shadow-lg shadow-black/5 p-5 sm:p-8 text-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        {/* Encabezado: en celular 1º, en lg izquierda fila 1 */}
        <div className="lg:col-start-1 lg:row-start-1 flex flex-col gap-2">
          <h2
            id="marco-title"
            className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-white leading-tight"
          >
            Yo seré parte del AgroTech Challenge
            <span className="text-[#C11776] ml-1">.</span>
          </h2>
          <p className="text-sm sm:text-base text-white/80 font-sans mt-1">
            Sube tu foto, escribe tu nombre y descarga tu marco en PNG para compartirlo en tus redes.
          </p>
        </div>

        {/* Vista previa (video con canvas encima): en celular 2º, en lg derecha filas 1 y 2 */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[480px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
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

        {/* Controles: en celular 3º, en lg izquierda fila 2 */}
        <div className="lg:col-start-1 lg:row-start-2 flex flex-col gap-5">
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

          <div className="flex flex-col sm:flex-row gap-3">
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
              className="rounded-full py-2.5 px-6 font-bold text-sm bg-white/20 hover:bg-white/30 border border-white/40 text-white shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>{foto ? 'Cambiar foto' : 'Subir foto'}</span>
            </button>

            <button
              type="button"
              disabled={!puedeDescargar || isDownloading}
              onClick={handleDownload}
              className={`rounded-full py-2.5 px-6 font-bold text-sm text-white shadow-lg shadow-[#C11776]/30 border border-white/20 transition-all duration-300 flex items-center justify-center gap-2 ${
                puedeDescargar && !isDownloading
                  ? 'bg-[#C11776] hover:bg-[#A31163] hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
                  : 'bg-[#C11776]/50 opacity-60 cursor-not-allowed'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'Generando...' : 'Descargar PNG'}</span>
            </button>
          </div>

          {!puedeDescargar && (
            <p className="text-white/70 text-xs font-sans -mt-2">
              Sube tu foto y escribe tu nombre para descargar.
            </p>
          )}

          {error && (
            <div role="alert" className="text-red-300 text-xs font-sans flex items-center gap-1.5 -mt-1">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
