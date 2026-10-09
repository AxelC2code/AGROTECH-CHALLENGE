import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Users, Plus, ChevronRight, Lock, RefreshCw, AlertTriangle, Database, Zap, Eye, Shield, Cpu, Activity, Clock } from 'lucide-react';
import type { Team, RegistrationFormData, ModalMode } from './types';
import { RegistrationModal } from './components/RegistrationModal';
import { TeamMembersModal } from './components/TeamMembersModal';
import { Toast } from './components/Toast';
import { CyberBarcode } from './components/CyberBarcode';
import { AlliesMarquee } from './components/AlliesMarquee';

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

  // Estados del modal de ver integrantes (vinculado dinámicamente por nombre)
  const [selectedTeamNameForMembers, setSelectedTeamNameForMembers] = useState<string | null>(null);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [isToastOpen, setIsToastOpen] = useState(false);

  // Pantalla de Carga Inicial (Preloader)
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPreloaderMounted, setIsPreloaderMounted] = useState(true);

  // Seguimiento de Scroll Interactivo
  const [scrollY, setScrollY] = useState(0);

  // Detección de Entrada en Viewport para Escuadrones (Fade In Up & Stagger)
  const squadsRef = useRef<HTMLElement | null>(null);
  const [isSquadsVisible, setIsSquadsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrollY(currentScroll);
      // Gatillo adicional por scroll para garantizar visibilidad al bajar
      if (currentScroll > 60) {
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

  // Reloj / Cuenta Regresiva de la Hackathon (Finaliza: 16 de Octubre a las 5:00 PM)
  const calculateTimeLeft = useCallback(() => {
    // 16 de octubre de 2026 a las 17:00:00 (5:00 PM)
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
    }, 2500);

    const unmountTimer = setTimeout(() => {
      setIsPreloaderMounted(false);
    }, 3200); // 2500ms + 700ms de desvanecimiento suave

    return () => {
      clearTimeout(timer);
      clearTimeout(unmountTimer);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastOpen(true);
  };

  // Obtener equipo activo para el modal en tiempo real
  const activeTeamForMembers = useMemo(() => {
    if (!selectedTeamNameForMembers) return null;
    return (
      teams.find(
        (t) => t.name.trim().toLowerCase() === selectedTeamNameForMembers.trim().toLowerCase()
      ) || null
    );
  }, [teams, selectedTeamNameForMembers]);

  // Función de sincronización en segundo plano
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
        setFetchError('Fallo en el enlace cuántico con Google Sheets. Revisa la URL o la red.');
      }
    } finally {
      setIsLoadingTeams(false);
      setIsSyncing(false);
    }
  }, [teams.length]);

  // Sincronización periódica y al re-enfocar la pestaña (SWR Pattern)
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

  // Manejadores sincronizados con el historial del navegador (Mobile Back Gesture)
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

  // Listener para el botón "Atrás" de celulares (Android/iOS) y tecla Esc en PC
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

  // Envío Instantáneo con Actualización Optimista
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
      showToast(`¡Nodo de escuadrón "${data.teamName}" inicializado con éxito!`);
    } else {
      showToast(`¡Protocolo de enlace completado para "${data.teamName}"!`);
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
    <div className="min-h-screen text-gray-100 flex flex-col font-sans selection:bg-green-500/30 selection:text-green-300 relative">
      {/* Pantalla de Carga Inicial (Preloader Inmersivo) */}
      {isPreloaderMounted && (
        <div
          className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-center transition-opacity duration-700 ease-out ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
        >
          {/* Resplandor ambiental de fondo */}
          <div className="absolute w-72 h-72 rounded-full bg-green-500/10 blur-[100px] pointer-events-none"></div>

          {/* Contenido Central */}
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-mono text-green-400 font-bold tracking-widest text-sm sm:text-base drop-shadow-[0_0_12px_rgba(34,197,94,0.6)]">
              [ INICIANDO SISTEMA ]
            </h2>

            {/* 3 Puntitos parpadeantes secuenciales */}
            <div className="flex items-center gap-2 mt-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-dot-1 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-dot-2 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-dot-3 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
            </div>
          </div>
        </div>
      )}

      {/* Contenedor Base del Fondo Animado (Gradient Blobs: Verde Neón & Morado Cuántico) */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-black pointer-events-none">
        {/* Nube 1 (Verde Neón Brillante) */}
        <div className="absolute -top-16 -left-16 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] rounded-full bg-green-500/35 blur-[95px] sm:blur-[120px] animate-blob-green"></div>

        {/* Nube 2 (Morada Eléctrica Brillante) */}
        <div className="absolute -bottom-16 -right-16 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] rounded-full bg-purple-600/40 blur-[95px] sm:blur-[120px] animate-blob-purple"></div>

        {/* Capa de Malla y Cuadrícula Cibernética Semitransparente */}
        <div className="absolute inset-0 w-full h-full cyber-mesh-overlay opacity-60"></div>
      </div>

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

      {/* Navbar Superior Cyberpunk / Quantum Tech */}
      <nav className="border-b border-green-500/20 bg-black/80 backdrop-blur-xl relative z-30 w-full">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 lg:px-12 h-16 flex items-center justify-between w-full relative">
          {/* Logo Agrotech Challenge con acento Cyber */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="bg-white/95 px-2.5 py-1 sm:px-3 rounded shadow-[0_0_15px_rgba(34,197,94,0.25)] border border-green-500/40 flex items-center justify-center transition-all hover:border-purple-500 shrink-0">
              <img
                src="/PERU TECH WEEK.png"
                alt="Agrotech Challenge Logo"
                className="h-6 sm:h-8 w-auto object-contain"
              />
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="h-3.5 sm:h-4 w-[1px] bg-green-500/30 shrink-0"></span>
              <div className="overflow-hidden whitespace-nowrap max-w-[110px] xs:max-w-[160px] sm:max-w-none">
                <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-mono tracking-wider sm:tracking-widest uppercase text-green-400/90 flex items-center gap-1 sm:gap-1.5 animate-cyber-ticker">
                  <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-400 shrink-0" />
                  <span>PERU TECH WEEK // 2026</span>
                </span>
              </div>
            </div>
          </div>

          {/* Botón Principal Navbar */}
          <button
            onClick={handleOpenCreateModal}
            className="bg-transparent border-2 border-green-500 text-green-400 font-bold px-2.5 py-1 sm:px-4 sm:py-2 rounded text-[11px] sm:text-sm font-mono tracking-wider uppercase flex items-center gap-1 sm:gap-1.5 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] active:scale-95 transition-all duration-300 cursor-pointer shrink-0 ml-2"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Crear Equipo</span>
          </button>
        </div>
      </nav>

      {/* Barra Sticky Header Flotante al hacer Scroll (> 80px) */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-500/30 py-2.5 shadow-[0_4px_30px_rgba(0,0,0,0.9)] transition-all duration-300 w-full ${scrollY > 80
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
          }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 lg:px-12 w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-black tracking-wider uppercase font-sans text-gray-100">
              Agrotech <span className="text-green-400">Challenge</span>
            </h2>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="bg-transparent border border-green-500 text-green-400 font-bold px-3 py-1 rounded text-xs font-mono tracking-wider uppercase flex items-center gap-1 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Crear Equipo</span>
          </button>
        </div>
      </div>

      {/* Título Principal en el Hero */}
      <div className="relative z-10 pt-6 sm:pt-8 md:pt-10 pb-1 md:pb-2 px-4 flex items-center justify-center">
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-wider uppercase font-sans text-gray-100 leading-[1.08] text-center drop-shadow-[0_0_25px_rgba(34,197,94,0.25)]">
          Agrotech{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-emerald-300 to-purple-400">
            Challenge
          </span>
        </h1>
      </div>

      {/* Hero Section complementaria con Reloj de la Hackathon y Fade Out dinámico */}
      <section className="relative pb-4 md:pb-6 px-4 text-center overflow-hidden z-10">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          {/* Badge estilo Ciberseguridad / Quantum */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-green-500/40 bg-green-500/10 text-green-400 text-[10px] md:text-xs font-mono uppercase tracking-widest font-semibold mb-2.5 md:mb-3 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
            <Activity className="w-3 h-3 md:w-3.5 md:h-3.5 text-purple-400" />
            <span>SISTEMA DE ACCESO ACTIVO • FORMA TU EQUIPO</span>
          </div>

          <p className="text-green-50/70 text-xs sm:text-sm md:text-base max-w-xl font-normal leading-relaxed">
            Plataforma de conformación de escuadrones, auditoría de vacantes y enlace directo por WhatsApp.
          </p>

          {/* Reloj / Cuenta Regresiva de la Hackathon (Fade Out dinámico en Scroll) */}
          <div
            className={`mt-4 md:mt-6 w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-3xl transition-all duration-500 ${scrollY > 80
              ? 'opacity-0 -translate-y-6 pointer-events-none scale-95'
              : 'opacity-100 translate-y-0 scale-100'
              }`}
          >
            <div className="p-3.5 sm:p-4 md:p-6 lg:p-7 rounded-xl md:rounded-2xl bg-black/75 border border-green-500/40 backdrop-blur-md cyber-card shadow-[0_0_30px_rgba(34,197,94,0.2)] md:shadow-[0_0_45px_rgba(34,197,94,0.25)]">
              <div className="flex items-center justify-between text-[10px] sm:text-xs md:text-sm font-mono text-zinc-400 uppercase tracking-widest border-b border-green-500/20 pb-2 md:pb-3 mb-3 md:mb-4">
                <span className="flex items-center gap-1.5 md:gap-2 text-green-400 font-bold">
                  <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-purple-400 animate-pulse" />
                  // INICIO_DE_HACKATHON
                </span>
                <span className="text-purple-400 font-bold">[16 OCT • 5:00 PM]</span>
              </div>

              {/* Contadores Digitales en Tiempo Real */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4 lg:gap-5 text-center font-mono">
                <div className="bg-zinc-950/85 border border-green-500/25 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-4 lg:p-5 hover:border-green-500/50 transition-colors">
                  <span className="block text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-green-400 drop-shadow-[0_0_14px_rgba(34,197,94,0.7)]">
                    {String(timeLeft.days).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs uppercase text-zinc-400 tracking-wider font-semibold mt-1 block">DÍAS</span>
                </div>
                <div className="bg-zinc-950/85 border border-green-500/25 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-4 lg:p-5 hover:border-green-500/50 transition-colors">
                  <span className="block text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-100">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs uppercase text-zinc-400 tracking-wider font-semibold mt-1 block">HORAS</span>
                </div>
                <div className="bg-zinc-950/85 border border-green-500/25 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-4 lg:p-5 hover:border-green-500/50 transition-colors">
                  <span className="block text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-100">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs uppercase text-zinc-400 tracking-wider font-semibold mt-1 block">MIN</span>
                </div>
                <div className="bg-zinc-950/85 border border-purple-500/35 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-4 lg:p-5 shadow-[0_0_18px_rgba(168,85,247,0.25)] hover:border-purple-500/60 transition-colors">
                  <span className="block text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-purple-400 animate-pulse drop-shadow-[0_0_14px_rgba(168,85,247,0.7)]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] sm:text-[10px] md:text-xs uppercase text-purple-400/90 tracking-wider font-semibold mt-1 block">SEG</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 md:mt-5 flex items-center gap-3">
            <CyberBarcode label="SIDE EVENT-PERU TECH WEEK" />
          </div>
        </div>
      </section>

      {/* Infinite Marquee de Aliados Estratégicos */}
      <AlliesMarquee />

      {/* Main Content (Sección de Escuadrones con Animación Fade In Up) */}
      <main
        ref={squadsRef}
        className={`flex-1 px-4 md:px-8 lg:px-12 py-6 sm:py-8 max-w-screen-2xl mx-auto w-full flex flex-col gap-6 relative z-10 transition-all duration-[800ms] ease-out ${isSquadsVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
          }`}
      >

        {/* Banner si Google Sheets no está configurado */}
        {!GOOGLE_SHEETS_URL && (
          <div className="bg-black/80 border border-green-500/30 p-4 rounded-lg flex items-start sm:items-center justify-between gap-4 backdrop-blur-md shadow-[0_0_15px_rgba(34,197,94,0.15)] w-full">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-green-500/10 text-green-400 shrink-0 border border-green-500/30">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-green-400 font-bold">// NÚCLEO GOOGLE SHEETS PENDIENTE</p>
                <p className="text-xs text-green-50/70 mt-0.5">
                  Establece la URL Web App en <code className="text-green-400 bg-zinc-950 px-1 py-0.5 rounded font-mono border border-green-500/30">GOOGLE_SHEETS_URL</code> dentro de <code className="text-purple-300 bg-zinc-950 px-1 py-0.5 rounded font-mono border border-purple-500/30">src/App.tsx</code>.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-purple-500/40 bg-purple-500/10 text-purple-400 shrink-0">
              SIMULACIÓN_ACTIVA
            </span>
          </div>
        )}

        {/* Action Bar (Header de la sección distribuido de extremo a extremo) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-green-500/20 w-full">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black tracking-wider uppercase font-sans text-gray-100 flex items-center gap-2">
                <span className="text-green-400 font-mono font-bold select-none">&gt;_</span>
                ESCUADRONES REGISTRADOS
              </h2>

              {/* Indicador de sincronización en vivo */}
              {isSyncing ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase font-semibold text-green-400 bg-green-500/10 border border-green-500/40 px-2 py-0.5 rounded animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.3)]">
                  <RefreshCw className="w-2.5 h-2.5 animate-spin" /> ENLACE_ACTIVO
                </span>
              ) : (
                <button
                  onClick={() => fetchTeams(false)}
                  className="p-1.5 text-zinc-400 hover:text-green-400 rounded hover:bg-zinc-950 border border-transparent hover:border-green-500/30 transition-all cursor-pointer"
                  title="Sincronizar ahora"
                  aria-label="Sincronizar ahora"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="text-xs text-green-50/70 mt-0.5">
              Inspecciona los nodos de cada equipo, examina sus perfiles o postula como nuevo integrante.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleOpenCreateModal}
              className="bg-transparent border-2 border-green-500 text-green-400 font-bold font-mono py-2 px-4 rounded flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] active:scale-95 shrink-0 cursor-pointer text-xs sm:text-sm tracking-wider uppercase"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Nuevo Equipo</span>
            </button>
          </div>
        </div>

        {/* Loading State Inicial */}
        {isLoadingTeams && teams.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-2 border-green-500/20 border-t-green-400 animate-spin shadow-[0_0_20px_rgba(34,197,94,0.4)]"></div>
              <Cpu className="w-6 h-6 text-purple-400 absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-100 font-mono uppercase tracking-wider">
                SINCRONIZANDO TELEMETRÍA EN TIEMPO REAL...
              </p>
              <p className="text-xs text-green-400/80 font-mono mt-1">// ESTABLECIENDO CONEXIÓN CON GOOGLE SHEETS</p>
            </div>
          </div>
        ) : fetchError && teams.length === 0 ? (
          /* Error State */
          <div className="bg-red-950/20 border border-red-500/40 rounded-lg p-6 text-center flex flex-col items-center gap-3">
            <AlertTriangle className="w-7 h-7 text-red-400" />
            <p className="text-xs sm:text-sm font-semibold text-red-300 font-mono">{fetchError}</p>
            <button
              onClick={() => fetchTeams(false)}
              className="px-3.5 py-1.5 rounded bg-transparent hover:bg-red-500/20 text-red-400 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 border border-red-500/50 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> REINTENTAR_ENLACE
            </button>
          </div>
        ) : teams.length === 0 ? (
          /* Empty State */
          <div className="bg-black/60 border border-green-500/30 rounded-xl p-12 text-center flex flex-col items-center gap-4 backdrop-blur-md cyber-card shadow-[0_0_20px_rgba(34,197,94,0.15)]">
            <div className="p-3 rounded bg-zinc-950 border border-green-500/40 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.25)]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-100 font-sans uppercase tracking-wider">
                NINGÚN ESCUADRÓN DESPLEGADO AÚN
              </h3>
              <p className="text-xs text-green-50/70 mt-1 max-w-sm">
                Sé el primer comandante en inicializar un nodo de equipo para el Agrotech Challenge 2026.
              </p>
            </div>
            <button
              onClick={handleOpenCreateModal}
              className="mt-1 bg-transparent border-2 border-green-500 text-green-400 font-bold font-mono py-2 px-4 rounded flex items-center gap-2 transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] cursor-pointer text-xs uppercase tracking-wider"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Inicializar Primer Equipo</span>
            </button>
          </div>
        ) : (
          /* Team Grid Responsivo - 1 col en móvil, 2 en tablet, 3 en desktop, 4 en desktop grande (XL) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
            {teams.map((team, index) => {
              const isFull = team.membersCount >= team.maxMembers;

              return (
                <div
                  key={team.id}
                  style={{
                    transitionDelay: isSquadsVisible ? `${Math.min(index * 90, 600)}ms` : '0ms',
                  }}
                  className={`bg-black/60 backdrop-blur-md border border-green-500/30 rounded-xl p-5 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.45)] transition-all duration-700 ease-out flex flex-col gap-4 relative group cyber-card ${isSquadsVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-[0.98]'
                    }`}
                >
                  {/* Esquinas decorativas de ciberseguridad */}
                  <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-green-400 group-hover:border-purple-400 transition-colors"></div>
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-green-400 group-hover:border-purple-400 transition-colors"></div>
                  <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-green-400 group-hover:border-purple-400 transition-colors"></div>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-green-400 group-hover:border-purple-400 transition-colors"></div>

                  {/* Header de la tarjeta */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                          [NODE_{String(team.id).slice(-4)}]
                        </span>
                        <CyberBarcode label={`ID-${team.id}`} />
                      </div>
                      <h3
                        className="text-base font-bold text-gray-100 truncate tracking-wide font-sans group-hover:text-green-300 transition-colors uppercase"
                        title={team.name}
                      >
                        {team.name}
                      </h3>
                    </div>

                    {/* Badge Tech LLENO / DISPONIBLE */}
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider uppercase border shrink-0 transition-all ${isFull
                        ? 'border-purple-500/50 bg-purple-500/10 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                        : 'border-green-500/50 bg-green-500/10 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                        }`}
                    >
                      {isFull ? 'COMPLETO' : 'DISPONIBLE'}
                    </span>
                  </div>

                  {/* Contador de capacidad con font-mono */}
                  <div className="flex items-center justify-between text-xs text-green-50/70 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-green-400" />
                      <span>Tripulación</span>
                    </span>
                    <span className="font-bold text-gray-100 font-mono tracking-wider">
                      {team.membersCount} / {team.maxMembers}
                    </span>
                  </div>

                  {/* Barra de progreso fina tech */}
                  <div className="w-full bg-black rounded-full h-1.5 overflow-hidden border border-green-500/20">
                    <div
                      className={`h-full transition-all duration-500 ${isFull
                        ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-[0_0_8px_rgba(168,85,247,0.7)]'
                        : 'bg-gradient-to-r from-green-500 to-emerald-400 shadow-[0_0_8px_rgba(34,197,94,0.7)]'
                        }`}
                      style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
                    ></div>
                  </div>

                  {/* Botones de acción */}
                  <div className="mt-auto pt-2 flex flex-col gap-2">
                    {/* Botón Ver Integrantes */}
                    <button
                      onClick={() => handleOpenMembersModal(team)}
                      className="w-full py-2 px-3 rounded text-xs font-mono font-medium bg-black/80 hover:bg-zinc-950 text-green-400 hover:text-purple-300 border border-green-500/30 hover:border-purple-500/60 flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-[0_0_10px_rgba(34,197,94,0.1)] hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                    >
                      <Eye className="w-3.5 h-3.5 text-green-400 group-hover:text-purple-400 transition-colors" />
                      <span>Ver Integrantes ({team.membersCount})</span>
                    </button>

                    {/* Botón Unirse al equipo con reglas de diseño Cyberpunk */}
                    <button
                      disabled={isFull}
                      onClick={() => handleOpenJoinModal(team.name)}
                      className={`w-full py-2.5 rounded font-bold font-mono flex items-center justify-center gap-2 transition-all duration-300 text-xs tracking-wider uppercase ${isFull
                        ? 'bg-black/60 text-zinc-600 border border-zinc-800/80 cursor-not-allowed'
                        : 'bg-transparent border-2 border-green-500 text-green-400 hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] cursor-pointer active:scale-98 shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                        }`}
                    >
                      {isFull ? (
                        <>
                          <Lock className="w-3.5 h-3.5" /> Nodo Lleno
                        </>
                      ) : (
                        <>
                          Vincularse al equipo <ChevronRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer info tag */}
        <footer className="w-full flex flex-row items-center justify-center gap-2 text-[10px] sm:text-xs font-mono text-zinc-500 py-6 border-t border-green-500/20 mt-6 text-center flex-wrap px-4">
          <Zap className="w-3.5 h-3.5 text-green-400 animate-pulse shrink-0" />
          <span className="tracking-wider sm:tracking-widest leading-relaxed">
            // AGROTECH CHALLENGE 2026 • BY{' '}
            <a
              href="https://github.com/AxelC2code"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-purple-400 transition-colors underline underline-offset-4 decoration-green-500/50 hover:decoration-purple-400 font-bold inline-block"
            >
              AxelC2code
            </a>{' '}
            //
          </span>
        </footer>
      </main>
    </div>
  );
}
