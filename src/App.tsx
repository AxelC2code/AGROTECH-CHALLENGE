import { useState, useEffect, useCallback, useMemo } from 'react';
import { Users, Plus, ChevronRight, Lock, Loader2, RefreshCw, AlertTriangle, Database, Zap, Eye } from 'lucide-react';
import type { Team, RegistrationFormData, ModalMode } from './types';
import { RegistrationModal } from './components/RegistrationModal';
import { TeamMembersModal } from './components/TeamMembersModal';
import { Toast } from './components/Toast';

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
        setFetchError('No se pudo conectar con Google Sheets. Revisa la URL o tu conexión.');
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
      // Si el usuario presionó Atrás en el celular y había algún modal abierto, lo cerramos sin salir de la web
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
      showToast(`¡Equipo "${data.teamName}" registrado con éxito!`);
    } else {
      showToast(`¡Te has unido exitosamente a "${data.teamName}"!`);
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
    <div className="min-h-screen bg-[#08080a] text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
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

      {/* Navbar Superior Minimalista con Logo PTW */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo Agrotech Challenge */}
          <div className="flex items-center gap-3">
            <div className="bg-white px-3 py-1 rounded-md shadow-sm border border-zinc-700/50 flex items-center justify-center">
              <img
                src="/PERU TECH WEEK.png"
                alt="Agrotech Challenge"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="h-4 w-[1px] bg-zinc-800"></span>
              <span className="text-[11px] font-mono tracking-widest uppercase text-zinc-400">
                Hackathon 2026
              </span>
            </div>
          </div>

          {/* Botón Acción Rápida */}
          <button
            onClick={handleOpenCreateModal}
            className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm tracking-tight flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.25)] hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Crear Equipo</span>
          </button>
        </div>
      </nav>

      {/* Hero Section con Glow y Tipografía Tech */}
      <section className="relative pt-12 pb-8 px-4 text-center overflow-hidden">
        {/* Glow de Acento Verde Techweek detrás del título */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[520px] h-[180px] bg-emerald-500/12 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          {/* Badge estilo PTW */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono uppercase tracking-widest font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Inscripciones Abiertas • Edición 2026</span>
          </div>

          {/* Título Principal H1 Audaz con Degradado sutil */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-400 leading-[1.1]">
            Agrotech Challenge
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base mt-3 max-w-xl font-normal leading-relaxed">
            Plataforma oficial de registro de grupos y reclutamiento de integrantes para la hackathon de innovación agrícola.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full flex flex-col gap-6">

        {/* Banner informativo si la URL está vacía */}
        {!GOOGLE_SHEETS_URL && (
          <div className="bg-zinc-950/60 border border-zinc-800 p-4 rounded-md flex items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0 border border-emerald-500/20">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">Google Sheets pendiente de conectar</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Pega la URL de tu Web App en <code className="text-emerald-400 bg-zinc-900 px-1 py-0.5 rounded font-mono">GOOGLE_SHEETS_URL</code> dentro de <code className="text-zinc-300 bg-zinc-900 px-1 py-0.5 rounded font-mono">src/App.tsx</code> para sincronizar.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shrink-0">
              Mock Activo
            </span>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-800/60">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">Equipos Registrados</h2>

              {/* Indicador de sincronización en vivo */}
              {isSyncing ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md animate-pulse">
                  <RefreshCw className="w-2.5 h-2.5 animate-spin" /> Sincronizando
                </span>
              ) : (
                <button
                  onClick={() => fetchTeams(false)}
                  className="p-1.5 text-zinc-400 hover:text-white rounded-md hover:bg-zinc-900 transition-colors"
                  title="Sincronizar ahora"
                  aria-label="Sincronizar ahora"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Consulta a los miembros de cada equipo para coordinar por WhatsApp o súmate al grupo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenCreateModal}
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] active:scale-95 shrink-0 cursor-pointer text-xs sm:text-sm tracking-tight"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Nuevo Equipo</span>
            </button>
          </div>
        </div>

        {/* Loading State Inicial (solo si no hay ningún equipo en caché) */}
        {isLoadingTeams && teams.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-zinc-800 border-t-emerald-400 animate-spin"></div>
              <Loader2 className="w-5 h-5 text-emerald-400 absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-white">Sincronizando equipos en tiempo real...</p>
              <p className="text-xs text-zinc-500 font-mono mt-1">Conectando con Google Sheets</p>
            </div>
          </div>
        ) : fetchError && teams.length === 0 ? (
          /* Error State */
          <div className="bg-red-500/5 border border-red-500/20 rounded-md p-6 text-center flex flex-col items-center gap-3">
            <AlertTriangle className="w-7 h-7 text-red-400" />
            <p className="text-xs sm:text-sm font-semibold text-red-300">{fetchError}</p>
            <button
              onClick={() => fetchTeams(false)}
              className="px-3.5 py-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5 border border-red-500/30"
            >
              <RefreshCw className="w-3 h-3" /> Reintentar
            </button>
          </div>
        ) : teams.length === 0 ? (
          /* Empty State */
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-12 text-center flex flex-col items-center gap-4 backdrop-blur-md">
            <div className="p-3 rounded-md bg-zinc-900 border border-zinc-800 text-emerald-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Aún no hay equipos inscritos</h3>
              <p className="text-xs text-zinc-400 mt-1 max-w-sm">
                Sé el primer líder en dar el paso y crear un equipo para el Agrotech Challenge 2026.
              </p>
            </div>
            <button
              onClick={handleOpenCreateModal}
              className="mt-1 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-2 px-4 rounded-md flex items-center gap-2 transition-all active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.25)] cursor-pointer text-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Crear el Primer Equipo</span>
            </button>
          </div>
        ) : (
          /* Team Grid - Glassmorphism & Hover Glow */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {teams.map((team) => {
              const isFull = team.membersCount >= team.maxMembers;

              return (
                <div
                  key={team.id}
                  className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-xl p-5 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.12)] transition-all duration-300 flex flex-col gap-4 relative group"
                >
                  {/* Header de la tarjeta */}
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-base font-bold text-white truncate tracking-tight group-hover:text-emerald-300 transition-colors" title={team.name}>
                      {team.name}
                    </h3>

                    {/* Badge Tech LLENO / DISPONIBLE */}
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase border shrink-0 ${isFull
                          ? 'border-red-500/30 bg-red-500/10 text-red-400'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                        }`}
                    >
                      {isFull ? 'LLENO' : 'DISPONIBLE'}
                    </span>
                  </div>

                  {/* Contador de capacidad */}
                  <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-zinc-500" />
                      <span>Integrantes</span>
                    </span>
                    <span className="font-bold text-zinc-200">
                      {team.membersCount} / {team.maxMembers}
                    </span>
                  </div>

                  {/* Barra de progreso fina tech */}
                  <div className="w-full bg-zinc-950 rounded-full h-1 overflow-hidden border border-zinc-800/80">
                    <div
                      className={`h-full transition-all duration-500 ${isFull ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                        }`}
                      style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
                    ></div>
                  </div>

                  {/* Botones de acción */}
                  <div className="mt-auto pt-2 flex flex-col gap-2">
                    {/* Botón Ver Integrantes */}
                    <button
                      onClick={() => handleOpenMembersModal(team)}
                      className="w-full py-2 px-3 rounded-md text-xs font-mono font-medium bg-zinc-950/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Ver Integrantes ({team.membersCount})</span>
                    </button>

                    {/* Botón Unirse al equipo */}
                    <button
                      disabled={isFull}
                      onClick={() => handleOpenJoinModal(team.name)}
                      className={`w-full py-2.5 rounded-md font-bold flex items-center justify-center gap-2 transition-all text-xs tracking-tight ${isFull
                          ? 'bg-zinc-950/60 text-zinc-600 border border-zinc-800/60 cursor-not-allowed font-mono uppercase'
                          : 'bg-zinc-100 hover:bg-emerald-400 text-zinc-950 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer active:scale-98'
                        }`}
                    >
                      {isFull ? (
                        <>
                          <Lock className="w-3.5 h-3.5" /> Equipo Lleno
                        </>
                      ) : (
                        <>
                          Unirse al equipo <ChevronRight className="w-3.5 h-3.5" />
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
        <div className="flex items-center justify-center gap-2 text-xs font-mono text-zinc-600 py-6 border-t border-zinc-900 mt-6">
          <Zap className="w-3.5 h-3.5 text-emerald-500" />
          <span>• Agrotech Challenge 2026 •</span>
        </div>
      </main>
    </div>
  );
}
