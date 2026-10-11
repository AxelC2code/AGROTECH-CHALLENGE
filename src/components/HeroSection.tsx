import { useState, useEffect } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  ArrowRight,
  Radio,
  Wifi,
  Award,
  ChevronDown,
  Layers
} from 'lucide-react';
import { AlliesBar } from './AlliesMarquee';

interface HeroSectionProps {
  onOpenRegister?: () => void;
  onExploreClick?: () => void;
}

export function HeroSection({ onOpenRegister, onExploreClick }: HeroSectionProps) {
  // Simulación sutil de telemetría IoT de campo para reforzar tecnología tangible real
  const [soilMoisture, setSoilMoisture] = useState(42.4);
  const [temperature, setTemperature] = useState(21.8);

  useEffect(() => {
    const interval = setInterval(() => {
      setSoilMoisture((prev) => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1));
      setTemperature((prev) => +(prev + (Math.random() * 0.2 - 0.1)).toFixed(1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-transparent via-[#1E4B14]/20 to-transparent text-white z-10">
      {/* Capa de textura orgánica y halos de luz natural (Efecto sol de campo, no neón) */}
      <div className="absolute inset-0 pointer-events-none agro-texture-overlay opacity-90"></div>

      {/* Sutiles curvas de nivel topográficas / surcos agrícolas translúcidos */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none stroke-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path d="M-100 200 C300 280, 700 80, 1540 180" strokeWidth="2" strokeDasharray="6 8" />
        <path d="M-100 450 C400 320, 900 520, 1540 380" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M-100 700 C350 780, 850 620, 1540 720" strokeWidth="2" />
        <circle cx="1200" cy="220" r="320" strokeWidth="1.5" strokeDasharray="8 8" />
      </svg>

      {/* ========================================================================= */}
      {/* 1. ENCABEZADO / NAVBAR SUPERIOR CONTEXTUAL */}
      {/* ========================================================================= */}
      <header className="relative z-30 w-full pt-4 sm:pt-6 px-4 sm:px-8">
        <nav className="w-full mx-auto rounded-2xl md:rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shadow-black/5 py-3 px-4 sm:px-6 flex items-center justify-between transition-all">
          {/* Logo y Badge de Iniciativa */}
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-1 sm:p-1.5 shadow-sm mx-auto flex justify-center items-center shrink-0 w-8 h-8 sm:w-10 sm:h-10 overflow-hidden border border-white/80">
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
                PERU TECH WEEK • HACKATHON
              </span>
            </div>
          </div>

          {/* Badges de Navegación / Datos Rápidos (Desktop) */}
          <div className="hidden lg:flex items-center justify-center gap-2.5 mx-auto">
            <span className="rounded-full py-1.5 px-3.5 font-semibold text-xs bg-white/15 backdrop-blur-md border border-white/30 text-white mx-auto flex justify-center items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-white/90" />
              17 - 18 Octubre
            </span>
            <span className="rounded-full py-1.5 px-3.5 font-semibold text-xs bg-white/15 backdrop-blur-md border border-white/30 text-white mx-auto flex justify-center items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-white/90" />
              Trujillo, Perú
            </span>
            <span className="rounded-full py-1.5 px-3.5 font-semibold text-xs bg-white/25 text-white border border-white/30 mx-auto flex justify-center items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-200 animate-pulse" />
              Convocatoria Abierta
            </span>
          </div>

          {/* Botón CTA Navbar */}
          <button
            onClick={onOpenRegister}
            className="rounded-full py-1.5 px-4 sm:py-2 sm:px-5 font-semibold text-xs sm:text-sm bg-[#C11776] hover:bg-[#A31163] text-white shadow-lg shadow-[#C11776]/30 border border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex justify-center items-center gap-1.5"
          >
            <span>Inscribir Equipo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </nav>
      </header>

      {/* ========================================================================= */}
      {/* 2. HERO PRINCIPAL: DOS COLUMNAS (CONTENIDO + TARJETA GLASSMORPHISM FOTO) */}
      {/* ========================================================================= */}
      <section className="relative z-20 w-full px-4 sm:px-8 pt-8 sm:pt-12 md:pt-16 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* COLUMNA IZQUIERDA: TIPOGRAFÍA, BADGES Y CTA (7 columnas en desktop) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* GRUPO DE PASTILLAS / BADGES EN FORMA DE CÁPSULA */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5 sm:mb-6">
              {/* Badge Magenta Destacado */}
              <span className="rounded-full py-1.5 px-4 font-semibold text-xs sm:text-sm bg-[#C11776] text-white shadow-lg shadow-[#C11776]/25 border border-white/25 flex justify-center items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Challenge 2026
              </span>

              {/* Badge Blanco con Texto Verde Bosque */}
              <span className="rounded-full py-1.5 px-4 font-semibold text-xs sm:text-sm bg-white text-[#1E4B14] shadow-lg shadow-black/5 border border-white/40 flex justify-center items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#3E9422]" />
                17 - 18 Octubre
              </span>

              {/* Badge Traslúcido Suave */}
              <span className="rounded-full py-1.5 px-4 font-semibold text-xs sm:text-sm bg-white/20 backdrop-blur-md text-white border border-white/30 flex justify-center items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white/90" />
                Valle Santa Catalina • Trujillo
              </span>
            </div>

            {/* TÍTULO IMPACTANTE CON TRATAMIENTO TIPOGRÁFICO EN DOS LÍNEAS & DINÁMICA VISUAL */}
            <div className="relative group select-none">
              {/* Halo / Resplandor atmosférico para máximo contraste en móvil y desktop */}
              <div className="absolute -inset-x-4 -inset-y-2 bg-gradient-to-r from-white/15 via-[#C11776]/20 to-emerald-400/10 blur-2xl rounded-3xl pointer-events-none -z-10 opacity-80"></div>

              <h1 className="font-display font-black text-6xl min-[420px]:text-[4.25rem] sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl 2xl:text-9xl tracking-tight leading-[0.88] uppercase drop-shadow-md break-words transition-transform duration-300 group-hover:scale-[1.01]">
                <span className="block bg-gradient-to-r from-white via-white to-emerald-100 bg-clip-text text-transparent filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]">
                  AGROTECH
                </span>
                <span className="block bg-gradient-to-r from-white via-pink-200 to-[#FF2E93] bg-clip-text text-transparent animate-title-shimmer filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                  CHALLENGE
                  <span className="inline-block text-[#C11776] animate-pulse drop-shadow-[0_0_12px_rgba(193,23,118,0.9)] ml-1">
                    .
                  </span>
                </span>
              </h1>
            </div>

            {/* SUBTÍTULO TÉCNICO Y CONTEXTO REAL */}
            <div className="mt-4 sm:mt-5 max-w-xl">
              <p className="font-tech text-sm sm:text-base md:text-lg font-medium text-white/95 tracking-wide uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C11776]"></span>
                HACKATHON DE INNOVACIÓN AGRÍCOLA & BIOECONOMÍA
              </p>
              <p className="mt-2 text-sm sm:text-base text-white/85 font-sans leading-relaxed">
                48 horas para prototipar tecnología tangible de campo: telemetría IoT en cultivos,
                visión artificial para detección de plagas, gestión de recursos hídricos y robótica
                aplicada a la agricultura peruana.
              </p>
            </div>

            {/* ESPECIFICACIONES TÉCNICAS RÁPIDAS (Badges de Categoría) */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-tech text-white/90">
              <span className="rounded-full py-1 px-3 bg-white/10 backdrop-blur-sm border border-white/20 flex justify-center items-center">
                #IoT Agrícola
              </span>
              <span className="rounded-full py-1 px-3 bg-white/10 backdrop-blur-sm border border-white/20 flex justify-center items-center">
                #Riego Inteligente
              </span>
              <span className="rounded-full py-1 px-3 bg-white/10 backdrop-blur-sm border border-white/20 flex justify-center items-center">
                #Drones & Satelital
              </span>
              <span className="rounded-full py-1 px-3 bg-white/10 backdrop-blur-sm border border-white/20 flex justify-center items-center">
                #Hardware Libre
              </span>
            </div>

            {/* BOTONES DE LLAMADO A LA ACCIÓN (CTA) */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              {/* Botón Principal enérgico en Magenta */}
              <button
                onClick={onOpenRegister}
                className="rounded-full py-3.5 px-8 font-bold text-base sm:text-lg bg-[#C11776] hover:bg-[#A31163] text-white shadow-lg shadow-[#C11776]/35 border border-white/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-3 group"
              >
                <span>Inscribir Mi Equipo</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* Botón Secundario Transparente / Glassmorphism */}
              <button
                onClick={onExploreClick}
                className="rounded-full py-3.5 px-6 font-semibold text-sm sm:text-base bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md shadow-lg shadow-black/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4 text-white/90" />
                <span>Explorar Retos & Escuadrones</span>
              </button>
            </div>

            {/* Mini barra de confianza / cifras clave del evento */}
            <div className="mt-8 pt-5 border-t border-white/20 w-full flex items-center justify-start gap-6 sm:gap-10 text-white/90 font-tech">
              <div>
                <span className="block text-xl sm:text-2xl font-bold font-display text-white">S/. 10,000</span>
                <span className="text-[11px] sm:text-xs text-white/75 uppercase">En Premios y Capital</span>
              </div>
              <div className="h-8 w-[1px] bg-white/20"></div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold font-display text-white">48 HORAS</span>
                <span className="text-[11px] sm:text-xs text-white/75 uppercase">Reto en Campo Real</span>
              </div>
              <div className="h-8 w-[1px] bg-white/20"></div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold font-display text-white">15+ MENTORES</span>
                <span className="text-[11px] sm:text-xs text-white/75 uppercase">Agrónomos & Devs</span>
              </div>
            </div>

          </div>

          {/* COLUMNA DERECHA: TARJETA FLOTANTE GLASSMORPHISM CON FOTOGRAFÍA REAL DE CAMPO */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">

            {/* Resplandor orgánico posterior */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#3E9422] to-white/30 rounded-3xl blur-2xl opacity-40 -z-10"></div>

            {/* Tarjeta Flotante Principal Glassmorphism */}
            <div className="relative rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl shadow-green-950/20 p-3 sm:p-4.5 transition-all duration-500">

              {/* Contenedor de la Fotografía Documental Real */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#1E4B14] shadow-inner group">
                <img
                  src="/agrotech-field-photo.jpg"
                  alt="Agrónoma en campo real realizando mediciones con tablet y sensor IoT en cultivo"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />

                {/* Overlay de gradiente sutil inferior para legibilidad */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E4B14]/80 via-transparent to-black/20 pointer-events-none"></div>

                {/* Badge Superior: Dispositivo Activo */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full py-1 px-3 bg-black/50 backdrop-blur-md text-white text-[11px] font-tech font-semibold border border-white/25 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>NODO DE CAMPO #04 • LORAWAN</span>
                  </span>
                </div>

                {/* Badge Superior Derecho: Estado */}
                <div className="absolute top-3 right-3">
                  <span className="rounded-full py-1 px-3 bg-[#1E4B14]/80 backdrop-blur-md text-white text-[11px] font-tech border border-white/25 flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-emerald-300" />
                    <span>ONLINE</span>
                  </span>
                </div>

                {/* Pie de Foto Documental integrado */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div className="bg-black/60 backdrop-blur-md rounded-xl p-2.5 border border-white/20 max-w-[85%]">
                    <p className="text-[11px] font-tech uppercase text-emerald-300 tracking-wider font-bold">
                      // VALIDACIÓN EN SUELO VIVO
                    </p>
                    <p className="text-xs text-white/90 font-sans leading-tight mt-0.5">
                      Medición agronómica de nitrógeno, humedad edáfica y estrés hídrico en tiempo real.
                    </p>
                  </div>
                </div>
              </div>

              {/* TARJETA FLOTANTE DE TELEMETRÍA IOT (Superpuesta e interactiva) */}
              <div className="mt-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 p-3.5 text-[#1E4B14] shadow-lg shadow-black/5">
                <div className="flex items-center justify-between border-b border-[#1E4B14]/15 pb-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-md bg-[#3E9422]/15 text-[#1E4B14]">
                      <Radio className="w-4 h-4 text-[#3E9422]" />
                    </div>
                    <span className="font-tech text-xs uppercase tracking-wider font-bold text-[#1E4B14]">
                      Telemetría de Cultivo en Vivo
                    </span>
                  </div>
                  <span className="rounded-full py-0.5 px-2 bg-[#3E9422]/15 text-[#1E4B14] text-[10px] font-bold font-tech uppercase">
                    ESTADO ÓPTIMO
                  </span>
                </div>

                {/* Métricas en vivo del sensor */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-white/80 border border-[#1E4B14]/10 p-2">
                    <span className="block text-[10px] text-gray-500 font-tech uppercase">Humedad Suelo</span>
                    <span className="block text-base sm:text-lg font-bold font-tech text-[#1E4B14]">
                      {soilMoisture}%
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/80 border border-[#1E4B14]/10 p-2">
                    <span className="block text-[10px] text-gray-500 font-tech uppercase">Temp. Foliar</span>
                    <span className="block text-base sm:text-lg font-bold font-tech text-[#1E4B14]">
                      {temperature}°C
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/80 border border-[#1E4B14]/10 p-2">
                    <span className="block text-[10px] text-gray-500 font-tech uppercase">Batería Sonda</span>
                    <span className="block text-base sm:text-lg font-bold font-tech text-[#3E9422]">
                      98% Solar
                    </span>
                  </div>
                </div>
              </div>

              {/* Insignia Flotante Lateral Desplazada (Estilo Sticker de Evento) */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 rounded-2xl bg-[#C11776] text-white p-3 shadow-xl shadow-[#C11776]/30 border border-white/30 items-center gap-2.5 transform -rotate-2 hover:rotate-0 transition-transform">
                <Award className="w-6 h-6 text-yellow-300 shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-tech uppercase tracking-wider text-pink-100 font-semibold">
                    Certificación Oficial
                  </span>
                  <span className="block text-xs font-bold font-tech uppercase">
                    PERU TECH WEEK 2026
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* 3. BARRA DE ALIADOS / PATROCINADORES (CÁPSULA HORIZONTAL ALARGADA) */}
        {/* ========================================================================= */}
        <AlliesBar />

      </section>

      {/* Indicador de Desplazamiento Suave */}
      <div className="w-full flex justify-center pb-4 text-white/60">
        <button
          onClick={onExploreClick}
          className="flex flex-col items-center gap-1 text-xs font-tech uppercase tracking-widest hover:text-white transition-colors cursor-pointer"
        >
          <span>Conoce las bases y equipos</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>

    </div>
  );
}
