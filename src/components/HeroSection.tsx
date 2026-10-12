import { useState } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  ArrowRight,
  Radio,
  Clock,
  Video,
  Users,
  ChevronDown,
  Layers
} from 'lucide-react';
import { AlliesBar } from './AlliesMarquee';

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  isSpecial?: boolean;
}

const FRIDAY_SCHEDULE: ScheduleItem[] = [
  { id: 'fri-1', time: '17.00 - 17.15 horas', title: 'Bienvenida' },
  { id: 'fri-2', time: '17.15 - 18.00 horas', title: 'Capacitación 1' },
  { id: 'fri-3', time: '18.10 - 18.55 horas', title: 'Capacitación 2' },
  { id: 'fri-4', time: '19.10 - 19.55 horas', title: 'Capacitación 3' },
  { id: 'fri-5', time: '20.00 - 20.15 horas', title: 'Cierre fase virtual' },
];

const SATURDAY_SCHEDULE: ScheduleItem[] = [
  { id: 'sat-1', time: '8.00 - 8.30 horas', title: 'Recepción de participantes' },
  { id: 'sat-2', time: '8.30 - 9.30 horas', title: 'Ceremonia de Apertura & Kick-off' },
  { id: 'sat-3', time: '9.30 - 13.00 horas', title: 'Bloque de Desarrollo I' },
  { id: 'sat-4', time: '11.00 - 11.30 horas', title: 'Ponente de Entretiempo 1', isSpecial: true },
  { id: 'sat-5', time: '13.00 - 14.00 horas', title: 'Almuerzo' },
  { id: 'sat-6', time: '14.00 - 18.00 horas', title: 'Bloque de Desarrollo II' },
  { id: 'sat-7', time: '16.00 - 16.30 horas', title: 'Ponente de Entretiempo 2', isSpecial: true },
  { id: 'sat-8', time: '18.00 - 18.30 horas', title: 'Coffee Break de Integración + STANDS' },
  { id: 'sat-9', time: '18.30 - 20.00 horas', title: 'Gran Final: Pitches' },
  { id: 'sat-10', time: '20.00 - 20.20 horas', title: 'Deliberación del jurado' },
  { id: 'sat-11', time: '20.20 - 21.00 horas', title: 'Ceremonia de Premiación y Clausura' },
];

interface HeroSectionProps {
  onOpenRegister?: () => void;
  onExploreClick?: () => void;
}

export function HeroSection({ onOpenRegister, onExploreClick }: HeroSectionProps) {
  const [selectedDay, setSelectedDay] = useState<'all' | 'fri' | 'sat'>('all');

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

          {/* COLUMNA DERECHA: CRONOGRAMA OFICIAL DEL EVENTO EN TIMELINE GLASSMORPHISM */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">

            {/* Resplandor orgánico posterior */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#3E9422] to-white/30 rounded-3xl blur-2xl opacity-40 -z-10"></div>

            {/* Tarjeta Flotante Principal Glassmorphism (glass-panel-card) */}
            <div className="glass-panel-card rounded-3xl p-4 sm:p-5 md:p-6 shadow-2xl shadow-green-950/20 text-[#1E4B14] transition-all duration-300">

              {/* Cabecera del Cronograma */}
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1E4B14]/15">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[#3E9422]/15 text-[#1E4B14]">
                    <Clock className="w-5 h-5 text-[#3E9422]" />
                  </div>
                  <div>
                    <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight text-[#1E4B14] uppercase leading-none">
                      Cronograma del Evento
                    </h2>
                    <span className="text-[10px] sm:text-[11px] font-tech text-gray-600 uppercase tracking-wider">
                      Hackathon // 16 & 17 Octubre 2026
                    </span>
                  </div>
                </div>

                <span className="rounded-full py-1 px-3 text-[10px] sm:text-[11px] font-tech font-bold uppercase bg-[#3E9422]/15 text-[#1E4B14] border border-[#3E9422]/30 flex items-center gap-1.5 shrink-0">
                  <Radio className="w-3 h-3 text-[#3E9422] animate-pulse" />
                  Oficial
                </span>
              </div>

              {/* Selector de Filtro por Día / Bloque */}
              <div className="flex items-center gap-1.5 p-1 bg-gray-100/90 rounded-2xl mb-4 text-xs font-tech">
                <button
                  type="button"
                  onClick={() => setSelectedDay('all')}
                  className={`flex-1 py-1.5 px-2 rounded-xl font-bold transition-all cursor-pointer text-center ${
                    selectedDay === 'all'
                      ? 'bg-[#1E4B14] text-white shadow-sm'
                      : 'text-gray-600 hover:text-[#1E4B14] hover:bg-white/80'
                  }`}
                >
                  Ver Todo
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDay('fri')}
                  className={`flex-1 py-1.5 px-2 rounded-xl font-bold transition-all cursor-pointer text-center ${
                    selectedDay === 'fri'
                      ? 'bg-[#3E9422] text-white shadow-sm'
                      : 'text-gray-600 hover:text-[#1E4B14] hover:bg-white/80'
                  }`}
                >
                  Viernes 16
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDay('sat')}
                  className={`flex-1 py-1.5 px-2 rounded-xl font-bold transition-all cursor-pointer text-center ${
                    selectedDay === 'sat'
                      ? 'bg-[#C11776] text-white shadow-sm'
                      : 'text-gray-600 hover:text-[#1E4B14] hover:bg-white/80'
                  }`}
                >
                  Sábado 17
                </button>
              </div>

              {/* Contenedor del Timeline Vertical con scroll suave */}
              <div className="max-h-[460px] sm:max-h-[500px] overflow-y-auto pr-1 sm:pr-2 space-y-6">

                {/* BLOQUE 1: VIERNES 16/10 (Virtual) */}
                {(selectedDay === 'all' || selectedDay === 'fri') && (
                  <div>
                    <div className="flex items-center justify-between mb-3.5 pb-1 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#3E9422]"></span>
                        <h3 className="font-tech text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E4B14]">
                          BLOQUE 1: VIERNES 16/10 (Virtual)
                        </h3>
                      </div>
                      <span className="rounded-full py-0.5 px-2.5 text-[10px] font-tech font-bold uppercase bg-[#3E9422]/15 text-[#1E4B14] border border-[#3E9422]/30 flex items-center gap-1">
                        <Video className="w-3 h-3 text-[#3E9422]" /> Fase Virtual
                      </span>
                    </div>

                    <div className="relative pl-6 sm:pl-7 border-l-2 border-dashed border-[#3E9422]/30 space-y-3 ml-2.5 sm:ml-3">
                      {FRIDAY_SCHEDULE.map((item) => (
                        <div key={item.id} className="relative group">
                          {/* Nodo Bullet */}
                          <div className="absolute -left-[30px] sm:-left-[34px] top-2.5 w-3 h-3 rounded-full bg-[#3E9422] ring-4 ring-[#3E9422]/20 shadow-xs"></div>

                          {/* Tarjeta de actividad */}
                          <div className="rounded-xl p-2.5 sm:p-3 bg-white/90 hover:bg-white border border-gray-200/90 shadow-xs hover:border-[#3E9422]/50 hover:shadow-sm transition-all duration-200">
                            <span className="font-tech font-bold text-xs text-gray-500 flex items-center gap-1.5">
                              <Clock className="w-3 h-3 text-[#3E9422]" />
                              {item.time}
                            </span>
                            <p className="font-sans font-semibold text-xs sm:text-sm text-[#1E4B14] mt-0.5 leading-snug">
                              {item.title}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* BLOQUE 2: SÁBADO 17/10 (Presencial) */}
                {(selectedDay === 'all' || selectedDay === 'sat') && (
                  <div>
                    <div className="flex items-center justify-between mb-3.5 pb-1 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C11776]"></span>
                        <h3 className="font-tech text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E4B14]">
                          BLOQUE 2: SÁBADO 17/10 (Presencial)
                        </h3>
                      </div>
                      <span className="rounded-full py-0.5 px-2.5 text-[10px] font-tech font-bold uppercase bg-[#C11776]/15 text-[#C11776] border border-[#C11776]/30 flex items-center gap-1">
                        <Users className="w-3 h-3 text-[#C11776]" /> En Campo
                      </span>
                    </div>

                    <div className="relative pl-6 sm:pl-7 border-l-2 border-dashed border-[#C11776]/35 space-y-3 ml-2.5 sm:ml-3">
                      {SATURDAY_SCHEDULE.map((item) => (
                        <div key={item.id} className="relative group">
                          {/* Nodo Bullet */}
                          {item.isSpecial ? (
                            <div className="absolute -left-[32px] sm:-left-[36px] top-2.5 w-4 h-4 rounded-full bg-[#C11776] ring-4 ring-[#C11776]/30 shadow-md flex items-center justify-center animate-pulse">
                              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                            </div>
                          ) : (
                            <div className="absolute -left-[30px] sm:-left-[34px] top-2.5 w-3 h-3 rounded-full bg-[#1E4B14] ring-4 ring-[#1E4B14]/15 shadow-xs"></div>
                          )}

                          {/* Tarjeta de actividad (Especial destacada en Magenta o Estándar) */}
                          {item.isSpecial ? (
                            <div className="rounded-2xl p-3 sm:p-3.5 bg-gradient-to-r from-[#C11776]/15 via-pink-50/90 to-white border-2 border-[#C11776] shadow-md shadow-[#C11776]/15 transition-all duration-300 hover:scale-[1.01]">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-tech font-bold text-xs sm:text-[13px] text-[#C11776] flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5" />
                                  {item.time}
                                </span>
                                <span className="rounded-full py-0.5 px-2 bg-[#C11776] text-white text-[10px] font-bold font-tech uppercase tracking-wide flex items-center gap-1 shadow-xs">
                                  <Sparkles className="w-2.5 h-2.5" /> Destacado
                                </span>
                              </div>
                              <p className="font-sans font-bold text-sm sm:text-base text-[#1E4B14] mt-1 leading-snug">
                                {item.title}
                              </p>
                            </div>
                          ) : (
                            <div className="rounded-xl p-2.5 sm:p-3 bg-white/90 hover:bg-white border border-gray-200/90 shadow-xs hover:border-[#1E4B14]/40 hover:shadow-sm transition-all duration-200">
                              <span className="font-tech font-bold text-xs text-gray-500 flex items-center gap-1.5">
                                <Clock className="w-3 h-3 text-[#1E4B14]" />
                                {item.time}
                              </span>
                              <p className="font-sans font-semibold text-xs sm:text-sm text-[#1E4B14] mt-0.5 leading-snug">
                                {item.title}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Pie informativo sutil */}
              <div className="mt-4 pt-3 border-t border-[#1E4B14]/10 flex items-center justify-between text-[11px] font-tech text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#3E9422]" /> Valle Santa Catalina, Trujillo
                </span>
                <span className="font-semibold text-[#1E4B14]">
                  16 Actividades Programadas
                </span>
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
