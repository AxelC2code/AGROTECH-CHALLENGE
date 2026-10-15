import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Users, Plus, ChevronRight, Lock, RefreshCw, AlertTriangle, Database, Eye, Leaf, Clock } from 'lucide-react';
import type { Team, RegistrationFormData, ModalMode } from './types';
import { RegistrationModal } from './components/RegistrationModal';
import { TeamMembersModal } from './components/TeamMembersModal';
import { Toast } from './components/Toast';
import { HeroSection } from './components/HeroSection';
import { TopographicBackground } from './components/TopographicBackground';
import { FrameMaker } from './components/FrameMaker';

// =========================================================================
// CONFIGURACIÓN DE GOOGLE SHEETS
// =========================================================================
export const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycby4-GRprU1_Sa9rc6NlkdS2Rq5fAhUgcWGlHWzqb7d-URlUsWKF4Jcvw5tf2wu7mdrL/exec';

const LOCAL_STORAGE_KEY = 'agrotech_teams_cache_v2';

// Datos de prueba con integrantes de ejemplo
const fallbackMockTeams: Team[] = [
  {
    id: '1',
    name: 'CodeCrafters',
    membersCount: 0,
    maxMembers: 5,
    members: [],
  },
  {
    id: '2',
    name: 'AgroInnovators',
    membersCount: 3,
    maxMembers: 5,
    members: [
      {
        fullName: 'Mateo Quispe',
        career: 'Ingeniería de Sistemas',
        phone: '987654321',
        instagram: 'mateo_dev',
        email: 'mateo@gmail.com',
      },
      {
        fullName: 'Lucía Fernández',
        career: 'Agronomía',
        phone: '912345678',
        instagram: 'lucia.agro',
        email: 'lucia@gmail.com',
      },
      {
        fullName: 'Diego Morales',
        career: 'Biotecnología',
        phone: '955443322',
        email: 'diego@gmail.com',
      },
    ],
  },
  {
    id: '3',
    name: 'TechTitans',
    membersCount: 5,
    maxMembers: 5,
    members: [
      { fullName: 'Ana Flores', career: 'Ingeniería de Software', phone: '944332211', instagram: 'ana_code', email: 'ana@gmail.com' },
      { fullName: 'Carlos Vega', career: 'Ingeniería Agrícola', phone: '922110099', email: 'carlos@gmail.com' },
      { fullName: 'Renato Silva', career: 'Ciencia de Datos', phone: '988776655', instagram: 'renato_ds', email: 'renato@gmail.com' },
      { fullName: 'Elena Cruz', career: 'Administración', phone: '977665544', email: 'elena@gmail.com' },
      { fullName: 'Valeria Rivas', career: 'Diseño UX/UI', phone: '966554433', instagram: 'vale_ui', email: 'valeria@gmail.com' },
    ],
  },
  {
    id: '4',
    name: 'FutureFarmers',
    membersCount: 4,
    maxMembers: 5,
    members: [
      { fullName: 'Jorge Ramírez', career: 'Ingeniería Electrónica', phone: '933221144', email: 'jorge@gmail.com' },
      { fullName: 'Sofía Castro', career: 'Ingeniería Ambiental', phone: '911223344', instagram: 'sofi_eco', email: 'sofia@gmail.com' },
      { fullName: 'Kevin Huamán', career: 'Ingeniería de Sistemas', phone: '944556677', email: 'kevin@gmail.com' },
      { fullName: 'Mariana Díaz', career: 'Agronegocios', phone: '955667788', instagram: 'mariana_diaz', email: 'mariana@gmail.com' },
    ],
  },
];

export default function App() {
  // Cargar caché local al instante (0ms de latencia inicial)
  const [teams, setTeams] = useState<Team[]>(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('Error leyendo caché local:', e);
    }
    return !GOOGLE_SHEETS_URL ? fallbackMockTeams : [];
  });

  const [isLoadingTeams, setIsLoadingTeams] = useState<boolean>(() => teams.length === 0);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Estados del modal de inscripción
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [selectedTeamName, setSelectedTeamName] = useState('');

  // Estados del modal de ver integrantes
  const [selectedTeamNameForMembers, setSelectedTeamNameForMembers] = useState<string | null>(null);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [isToastOpen, setIsToastOpen] = useState(false);

  // Pantalla de Carga Inicial (Preloader)
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPreloaderMounted, setIsPreloaderMounted] = useState(true);

  // Seguimiento de Scroll
  const [scrollY, setScrollY] = useState(0);

  // Detección de Entrada en Viewport para Escuadrones
  const squadsRef = useRef<HTMLElement | null>(null);
  const [isSquadsVisible, setIsSquadsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrollY(currentScroll);
      if (currentScroll > 100) {
        setIsSquadsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSquadsVisible(true);
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    const currentElem = squadsRef.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) observer.unobserve(currentElem);
      observer.disconnect();
    };
  }, [isLoaded]);

  // Reloj / Cuenta Regresiva de la Hackathon (16 de Octubre a las 5:00 PM)
  const calculateTimeLeft = useCallback(() => {
    const targetDate = new Date(2026, 9, 16, 17, 0, 0).getTime();
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }, []);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const countdownTimer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, [calculateTimeLeft]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2200);

    const unmountTimer = setTimeout(() => {
      setIsPreloaderMounted(false);
    }, 2900);

    return () => {
      clearTimeout(timer);
      clearTimeout(unmountTimer);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastOpen(true);
  };

  const activeTeamForMembers = useMemo(() => {
    if (!selectedTeamNameForMembers) return null;
    return (
      teams.find(
        (t) => t.name.trim().toLowerCase() === selectedTeamNameForMembers.trim().toLowerCase()
      ) || null
    );
  }, [teams, selectedTeamNameForMembers]);

  // Sincronización con Google Sheets
  const fetchTeams = useCallback(async (silent = false) => {
    if (!silent && teams.length === 0) {
      setIsLoadingTeams(true);
    }
    setIsSyncing(true);
    setFetchError(null);

    if (!GOOGLE_SHEETS_URL) {
      setTimeout(() => {
        setTeams(fallbackMockTeams);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fallbackMockTeams));
        setIsLoadingTeams(false);
        setIsSyncing(false);
      }, 200);
      return;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch(GOOGLE_SHEETS_URL, {
        method: 'GET',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();

      const teamList: Team[] = Array.isArray(data)
        ? data.map((t, idx) => ({
          id: t.id || String(idx + 1),
          name: t.name || t.Grupo || 'Equipo Sin Nombre',
          membersCount: Number(t.membersCount ?? (t.members ? t.members.length : 0)),
          maxMembers: Number(t.maxMembers ?? 5),
          members: Array.isArray(t.members) ? t.members : [],
        }))
        : [];

      setTeams(teamList);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(teamList));
    } catch (err) {
      console.error('Error al sincronizar equipos con Google Sheets:', err);
      if (teams.length === 0) {
        setFetchError('Fallo en el enlace con Google Sheets. Revisa la URL o la red.');
      }
    } finally {
      setIsLoadingTeams(false);
      setIsSyncing(false);
    }
  }, [teams.length]);

  useEffect(() => {
    fetchTeams(teams.length > 0);

    const intervalId = setInterval(() => {
      if (!document.hidden) {
        fetchTeams(true);
      }
    }, 20000);

    const handleWindowFocus = () => {
      fetchTeams(true);
    };
    window.addEventListener('focus', handleWindowFocus);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [fetchTeams, teams.length]);

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setSelectedTeamName('');
    setIsModalOpen(true);
    window.history.pushState({ modal: 'registration' }, '');
  };

  const handleOpenJoinModal = (teamName: string) => {
    setModalMode('join');
    setSelectedTeamName(teamName);
    setIsModalOpen(true);
    window.history.pushState({ modal: 'registration' }, '');
  };

  const handleOpenMembersModal = (team: Team) => {
    setSelectedTeamNameForMembers(team.name);
    setIsMembersModalOpen(true);
    window.history.pushState({ modal: 'members' }, '');
  };

  const handleCloseRegistrationModal = (fromPopState = false) => {
    setIsModalOpen(false);
    if (!fromPopState && window.history.state?.modal === 'registration') {
      window.history.back();
    }
  };

  const handleCloseMembersModal = (fromPopState = false) => {
    setIsMembersModalOpen(false);
    setSelectedTeamNameForMembers(null);
    if (!fromPopState && window.history.state?.modal === 'members') {
      window.history.back();
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      if (isModalOpen) {
        setIsModalOpen(false);
      }
      if (isMembersModalOpen) {
        setIsMembersModalOpen(false);
        setSelectedTeamNameForMembers(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isModalOpen) handleCloseRegistrationModal();
        if (isMembersModalOpen) handleCloseMembersModal();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, isMembersModalOpen]);

  const handleFormSubmit = async (data: RegistrationFormData, mode: ModalMode) => {
    const newMember = {
      fullName: `${data.firstName} ${data.lastName}`.trim(),
      firstName: data.firstName,
      lastName: data.lastName,
      career: data.career,
      phone: data.phone,
      instagram: data.instagram,
      email: data.email,
    };

    setTeams((prev) => {
      let updated: Team[];
      if (mode === 'create') {
        const existing = prev.find(
          (t) => t.name.trim().toLowerCase() === data.teamName.trim().toLowerCase()
        );
        if (existing) {
          updated = prev.map((t) =>
            t.id === existing.id
              ? {
                ...t,
                membersCount: Math.min(t.maxMembers, t.membersCount + 1),
                members: [...(t.members || []), newMember],
              }
              : t
          );
        } else {
          const newTeam: Team = {
            id: 'temp-' + Date.now(),
            name: data.teamName.trim(),
            membersCount: 1,
            maxMembers: 5,
            members: [newMember],
          };
          updated = [newTeam, ...prev];
        }
      } else {
        updated = prev.map((t) => {
          if (t.name.trim().toLowerCase() === data.teamName.trim().toLowerCase()) {
            return {
              ...t,
              membersCount: Math.min(t.maxMembers, t.membersCount + 1),
              members: [...(t.members || []), newMember],
            };
          }
          return t;
        });
      }

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    if (mode === 'create') {
      showToast(`¡Equipo "${data.teamName}" creado con éxito!`);
    } else {
      showToast(`¡Te has unido con éxito a "${data.teamName}"!`);
    }

    handleCloseRegistrationModal();

    if (GOOGLE_SHEETS_URL) {
      try {
        await fetch(GOOGLE_SHEETS_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify({
            Grupo: data.teamName,
            Nombres: data.firstName,
            Apellidos: data.lastName,
            Carrera: data.career,
            Telefono: data.phone,
            Instagram: data.instagram,
            Gmail: data.email,
          }),
        });

        fetchTeams(true);
      } catch (err) {
        console.error('Error enviando a Google Sheets en segundo plano:', err);
      }
    }
  };

  return (
    <div className="min-h-screen text-white flex flex-col font-sans bg-[#13330c] selection:bg-[#C11776] selection:text-white relative overflow-x-hidden">
      {/* Fondo Dinámico Suave: Curvas de Nivel Topográficas Vivas (Opción 2) */}
      <TopographicBackground />

      {/* Splash Screen / Loader con Logo Oficial PERU TECH WEEK */}
      {isPreloaderMounted && (
        <div
          className={`fixed inset-0 z-50 bg-gradient-to-b from-[#3E9422] via-[#1E4B14] to-[#13330c] flex flex-col items-center justify-center transition-opacity duration-700 ease-out px-4 select-none ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
        >
          {/* Textura orgánica sutil de fondo */}
          <div className="absolute inset-0 pointer-events-none agro-texture-overlay opacity-80"></div>

          <div className="relative z-10 flex flex-col items-center max-w-sm sm:max-w-md w-full text-center">
            {/* Tarjeta de Alto Contraste con el Logo Oficial */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/40 border border-white/80 flex items-center justify-center mb-6 animate-pulse">
              <img
                src="/PERU%20TECH%20WEEK.png"
                alt="Logo Oficial Agrotech Challenge - PERU TECH WEEK"
                className="h-24 sm:h-32 md:h-36 w-auto max-w-full object-contain"
                loading="eager"
              />
            </div>

            {/* Subtítulo Tecnológico & Indicador de Carga */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#C11776] animate-ping"></span>
              <span className="font-tech text-xs sm:text-sm tracking-widest uppercase text-white font-bold">
                Innovación & Hackathon de Campo
              </span>
            </div>

            {/* Barra de Progreso Dinámica */}
            <div className="w-48 sm:w-56 h-1.5 bg-white/20 rounded-full overflow-hidden relative shadow-inner">
              <div className="h-full bg-gradient-to-r from-[#4CA626] via-[#C11776] to-[#4CA626] rounded-full animate-marquee-infinite w-[200%]"></div>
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

      {/* Modal de Inscripción */}
      <RegistrationModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialTeamName={selectedTeamName}
        onClose={() => handleCloseRegistrationModal()}
        onSubmit={handleFormSubmit}
      />

      {/* Modal de Miembros del Equipo */}
      <TeamMembersModal
        isOpen={isMembersModalOpen}
        team={activeTeamForMembers}
        onClose={() => handleCloseMembersModal()}
        onJoinTeam={(teamName) => {
          handleCloseMembersModal();
          setTimeout(() => {
            handleOpenJoinModal(teamName);
          }, 50);
        }}
      />

      {/* Barra Sticky Header Flotante al hacer Scroll (> 140px) */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 bg-[#1E4B14]/90 backdrop-blur-md border-b border-white/20 py-2.5 shadow-lg shadow-black/10 transition-all duration-300 w-full ${scrollY > 140
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
          }`}
      >
        <div className="w-full px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-white rounded-full p-1 shadow-sm w-7 h-7 sm:w-8 sm:h-8 mx-auto flex justify-center items-center shrink-0 overflow-hidden border border-white/80">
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

          <button
            onClick={handleOpenCreateModal}
            className="rounded-full py-1.5 px-4 font-semibold text-xs sm:text-sm bg-[#C11776] hover:bg-[#A31163] text-white shadow-md shadow-[#C11776]/30 border border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex justify-center items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Crear Equipo</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* HERO SECTION COMPLETA: Encabezado, Título 2 Líneas, Badges, Foto & Aliados */}
      {/* ========================================================================= */}
      <HeroSection
        onOpenRegister={handleOpenCreateModal}
        onExploreClick={() => {
          squadsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* ========================================================================= */}
      {/* SECCIÓN COMPLEMENTARIA: CUENTA REGRESIVA & ESCUADRONES */}
      {/* ========================================================================= */}
      <div className="relative w-full text-white pt-10 pb-16 z-10">

        {/* RELOJ / CUENTA REGRESIVA DE LA HACKATHON */}
        <div className="w-full px-4 sm:px-8 mb-14 text-center">
          <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/25 shadow-lg shadow-black/5 p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/15 pb-3 mb-5 gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C11776]" />
                <span className="font-tech text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Cuenta Regresiva para el Inicio del Reto
                </span>
              </div>
              <span className="rounded-full py-0.5 px-3 bg-[#C11776] text-white text-[11px] font-tech font-bold uppercase">
                16 Octubre • 5:00 PM
              </span>
            </div>

            {/* Contadores Digitales en Tarjetas Blancas Limpias */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 font-tech">
              <div className="bg-white/95 rounded-2xl p-3 sm:p-5 text-[#1E4B14] shadow-md border border-white/80">
                <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#1E4B14]">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs uppercase text-gray-500 font-semibold tracking-wider block mt-1">
                  Días
                </span>
              </div>
              <div className="bg-white/95 rounded-2xl p-3 sm:p-5 text-[#1E4B14] shadow-md border border-white/80">
                <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#1E4B14]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs uppercase text-gray-500 font-semibold tracking-wider block mt-1">
                  Horas
                </span>
              </div>
              <div className="bg-white/95 rounded-2xl p-3 sm:p-5 text-[#1E4B14] shadow-md border border-white/80">
                <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#1E4B14]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs uppercase text-gray-500 font-semibold tracking-wider block mt-1">
                  Min
                </span>
              </div>
              <div className="bg-white/95 rounded-2xl p-3 sm:p-5 text-[#C11776] shadow-md border border-white/80">
                <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#C11776] animate-pulse">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs uppercase text-[#C11776] font-semibold tracking-wider block mt-1">
                  Seg
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENIDO PRINCIPAL: ESCUADRONES */}
        <main
          ref={squadsRef}
          className={`w-full px-4 sm:px-8 flex flex-col gap-6 transition-all duration-700 ease-out ${isSquadsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          {/* Banner si Google Sheets no está activo */}
          {!GOOGLE_SHEETS_URL && (
            <div className="bg-white/15 border border-white/30 p-4 rounded-2xl flex items-start sm:items-center justify-between gap-4 backdrop-blur-md shadow-lg shadow-black/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-white/20 text-white shrink-0">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-tech uppercase tracking-wider text-white font-bold">
                    Modo Demostración Activo
                  </p>
                  <p className="text-xs text-white/80 mt-0.5">
                    Utilizando datos de simulación local. Configura Google Sheets cuando desees guardar registros en vivo.
                  </p>
                </div>
              </div>
              <span className="rounded-full py-1 px-3 text-[11px] font-tech uppercase font-bold bg-[#C11776] text-white shrink-0">
                Simulación
              </span>
            </div>
          )}

          {/* Action Bar Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/20 w-full">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-display tracking-tight uppercase text-white flex items-center gap-2">
                  <Users className="w-6 h-6 text-[#4CA626]" />
                  <span>Escuadrones Registrados</span>
                </h2>

                {/* Sincronización en vivo */}
                {isSyncing ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-tech uppercase font-semibold text-white bg-white/20 border border-white/30 px-2.5 py-0.5 rounded-full animate-pulse">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Actualizando
                  </span>
                ) : (
                  <button
                    onClick={() => fetchTeams(false)}
                    className="p-1.5 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                    title="Actualizar datos"
                    aria-label="Actualizar datos"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>
              <p className="text-xs sm:text-sm text-white/80 mt-1 font-sans">
                Explora los equipos formados, consulta vacantes o postula como nuevo integrante.
              </p>
            </div>

            <button
              onClick={handleOpenCreateModal}
              className="rounded-full py-2.5 px-6 font-bold text-sm bg-[#C11776] hover:bg-[#A31163] text-white shadow-lg shadow-[#C11776]/30 border border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Nuevo Equipo</span>
            </button>
          </div>

          {/* Loading State */}
          {isLoadingTeams && teams.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <div className="w-12 h-12 rounded-full border-3 border-white/20 border-t-white animate-spin"></div>
              <p className="text-sm font-tech uppercase tracking-wider text-white">
                Cargando información de equipos...
              </p>
            </div>
          ) : fetchError && teams.length === 0 ? (
            /* Error State */
            <div className="bg-red-900/30 border border-red-400/40 rounded-2xl p-6 text-center flex flex-col items-center gap-3">
              <AlertTriangle className="w-7 h-7 text-red-300" />
              <p className="text-sm font-semibold text-red-200">{fetchError}</p>
              <button
                onClick={() => fetchTeams(false)}
                className="rounded-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-tech uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reintentar
              </button>
            </div>
          ) : teams.length === 0 ? (
            /* Empty State */
            <div className="bg-white/15 border border-white/25 rounded-3xl p-12 text-center flex flex-col items-center gap-4 backdrop-blur-md shadow-lg shadow-black/5">
              <div className="p-3.5 rounded-full bg-white text-[#3E9422] shadow-md">
                <Users className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-display uppercase tracking-tight text-white">
                  Aún no hay escuadrones registrados
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-sm font-sans">
                  Sé el primer líder en fundar un equipo para el AgroTech Challenge 2026.
                </p>
              </div>
              <button
                onClick={handleOpenCreateModal}
                className="mt-2 rounded-full py-2.5 px-6 font-bold text-sm bg-[#C11776] hover:bg-[#A31163] text-white shadow-lg shadow-[#C11776]/30 border border-white/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                Crear el Primer Equipo
              </button>
            </div>
          ) : (
            /* Grid de Equipos con Tarjetas de Estilo Orgánico & Glassmorphism */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
              {teams.map((team) => {
                const isFull = team.membersCount >= team.maxMembers;

                return (
                  <div
                    key={team.id}
                    className="bg-white/95 backdrop-blur-md border border-white/80 rounded-2xl p-5 shadow-lg shadow-black/5 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 flex flex-col gap-4 text-[#1E4B14] group"
                  >
                    {/* Header de la tarjeta */}
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-tech text-gray-500 uppercase tracking-wider block mb-0.5">
                          EQUIPO #{String(team.id).slice(-4)}
                        </span>
                        <h3
                          className="text-lg font-bold text-[#1E4B14] truncate font-sans tracking-tight"
                          title={team.name}
                        >
                          {team.name}
                        </h3>
                      </div>

                      {/* Badge LLENO / DISPONIBLE */}
                      <span
                        className={`rounded-full py-1 px-3 text-[11px] font-tech font-bold uppercase shrink-0 ${isFull
                          ? 'bg-gray-200 text-gray-600'
                          : 'bg-[#3E9422]/15 text-[#1E4B14] border border-[#3E9422]/30'
                          }`}
                      >
                        {isFull ? 'Completo' : 'Disponible'}
                      </span>
                    </div>

                    {/* Contador de capacidad */}
                    <div className="flex items-center justify-between text-xs text-gray-600 font-tech">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <Users className="w-3.5 h-3.5 text-[#3E9422]" />
                        <span>Integrantes</span>
                      </span>
                      <span className="font-bold text-[#1E4B14]">
                        {team.membersCount} / {team.maxMembers}
                      </span>
                    </div>

                    {/* Barra de progreso */}
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden border border-gray-200">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${isFull
                          ? 'bg-gray-400'
                          : 'bg-gradient-to-r from-[#4CA626] to-[#3E9422]'
                          }`}
                        style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
                      ></div>
                    </div>

                    {/* Botones de acción */}
                    <div className="mt-auto pt-2 flex flex-col gap-2">
                      <button
                        onClick={() => handleOpenMembersModal(team)}
                        className="w-full py-2 px-3 rounded-full text-xs font-tech font-semibold bg-gray-50 hover:bg-gray-100 text-[#1E4B14] border border-gray-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#3E9422]" />
                        <span>Ver Integrantes ({team.membersCount})</span>
                      </button>

                      <button
                        disabled={isFull}
                        onClick={() => handleOpenJoinModal(team.name)}
                        className={`w-full py-2.5 rounded-full font-bold font-tech flex items-center justify-center gap-1.5 transition-all duration-300 text-xs uppercase tracking-wider ${isFull
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                          : 'bg-[#C11776] hover:bg-[#A31163] text-white shadow-md shadow-[#C11776]/25 hover:scale-[1.02] cursor-pointer'
                          }`}
                      >
                        {isFull ? (
                          <>
                            <Lock className="w-3.5 h-3.5" /> Equipo Lleno
                          </>
                        ) : (
                          <>
                            <span>Unirse al Equipo</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Marco: Yo seré parte del AgroTech Challenge */}
          <FrameMaker />

          {/* Footer del Evento */}
          <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-tech text-white/70 py-8 border-t border-white/20 mt-10">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#4CA626]" />
              <span>AgroTech Challenge 2026</span>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              <span>Organizado en el marco de PERU TECH WEEK</span>
              <span>• by:</span>
              <a
                href="https://github.com/AxelC2code"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#C11776] underline underline-offset-2 transition-colors font-semibold"
              >
                AxelC2code
              </a>
              <span>•</span>
              <a
                href="mailto:danitzaparedes11@gmail.com"
                className="text-white hover:text-[#C11776] underline underline-offset-2 transition-colors font-semibold"
              >
                DanitzaP
              </a>
            </div>
          </footer>

        </main>
      </div>

    </div>
  );
}
