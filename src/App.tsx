import { useState, useEffect, useCallback, useMemo } from 'react';
import { Users, Plus, ChevronRight, Lock, Sparkles, Loader2, RefreshCw, AlertTriangle, Database, Zap, Eye } from 'lucide-react';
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
    // Sincronización inicial
    fetchTeams(teams.length > 0);

    // Auto-sincronización periódica en segundo plano cada 20 segundos
    const intervalId = setInterval(() => {
      if (!document.hidden) {
        fetchTeams(true);
      }
    }, 20000);

    // Revalidar cuando el usuario vuelve a enfocar la ventana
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
  };

  const handleOpenJoinModal = (teamName: string) => {
    setModalMode('join');
    setSelectedTeamName(teamName);
    setIsModalOpen(true);
  };

  const handleOpenMembersModal = (team: Team) => {
    setSelectedTeamNameForMembers(team.name);
    setIsMembersModalOpen(true);
  };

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

    // 1. Actualización optimista inmediata en memoria y caché local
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

    // 2. Feedback visual instantáneo
    if (mode === 'create') {
      showToast(`¡Equipo "${data.teamName}" creado e inscrito con éxito!`);
    } else {
      showToast(`¡Te has unido exitosamente a "${data.teamName}"!`);
    }

    // 3. Cerrar modal de inmediato
    setIsModalOpen(false);

    // 4. Enviar a Google Sheets en segundo plano sin bloquear al usuario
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

        // Revalidar en segundo plano inmediatamente tras confirmar el envío
        fetchTeams(true);
      } catch (err) {
        console.error('Error enviando a Google Sheets en segundo plano:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-textMain flex flex-col font-sans">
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
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
      />

      {/* Modal de Miembros del Equipo */}
      <TeamMembersModal
        isOpen={isMembersModalOpen}
        team={activeTeamForMembers}
        onClose={() => {
          setIsMembersModalOpen(false);
          setSelectedTeamNameForMembers(null);
        }}
        onJoinTeam={handleOpenJoinModal}
      />

      {/* Header */}
      <header className="p-6 text-center border-b border-card shadow-sm sticky top-0 bg-background/90 backdrop-blur z-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Hackathon Edición 2026
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Agrotech <span className="text-secondary">Challenge 2026</span>
        </h1>
        <p className="text-textMuted mt-1 font-medium">Inscripciones y Conexión de Equipos</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-5xl mx-auto w-full flex flex-col gap-6">
        
        {/* Banner informativo si la URL está vacía */}
        {!GOOGLE_SHEETS_URL && (
          <div className="bg-[#1a233a]/80 border border-purple-500/30 p-4 rounded-2xl flex items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-500/20 text-primary shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Google Sheets pendiente de conectar</p>
                <p className="text-xs text-textMuted">
                  Pega la URL de tu Web App en <code className="text-secondary bg-black/40 px-1 py-0.5 rounded">GOOGLE_SHEETS_URL</code> dentro de <code className="text-primary bg-black/40 px-1 py-0.5 rounded">src/App.tsx</code> para sincronizar en tiempo real.
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-secondary/20 text-secondary shrink-0">
              Mock Data Activo
            </span>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-bold text-white">Equipos Registrados</h2>
              
              {/* Indicador de sincronización en vivo */}
              {isSyncing ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-secondary bg-secondary/10 border border-secondary/20 px-2.5 py-0.5 rounded-full animate-pulse">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Sincronizando
                </span>
              ) : (
                <button
                  onClick={() => fetchTeams(false)}
                  className="p-1.5 text-textMuted hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                  title="Sincronizar ahora"
                  aria-label="Sincronizar ahora"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="text-xs text-textMuted mt-0.5">
              Haz clic en <strong>Ver Integrantes</strong> para chatear por WhatsApp o únete a un grupo.
            </p>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="bg-primary hover:bg-purple-500 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95 shrink-0 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>Crear Nuevo Equipo</span>
          </button>
        </div>

        {/* Loading State Inicial (solo si no hay ningún equipo en caché) */}
        {isLoadingTeams && teams.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-4 border-card border-t-secondary animate-spin"></div>
              <Loader2 className="w-6 h-6 text-secondary absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-white">Cargando equipos en tiempo real...</p>
              <p className="text-xs text-textMuted mt-1">Conectando con Google Sheets</p>
            </div>
          </div>
        ) : fetchError && teams.length === 0 ? (
          /* Error State */
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center flex flex-col items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-400" />
            <p className="text-sm font-semibold text-red-300">{fetchError}</p>
            <button
              onClick={() => fetchTeams(false)}
              className="px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reintentar conexión
            </button>
          </div>
        ) : teams.length === 0 ? (
          /* Empty State */
          <div className="bg-card/50 border border-gray-800 rounded-3xl p-12 text-center flex flex-col items-center gap-4">
            <div className="p-4 rounded-2xl bg-secondary/10 text-secondary">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Aún no hay equipos inscritos</h3>
              <p className="text-xs text-textMuted mt-1 max-w-sm">
                Sé el primer líder en dar el paso y crear un equipo para el Agrotech Challenge 2026.
              </p>
            </div>
            <button
              onClick={handleOpenCreateModal}
              className="mt-2 bg-secondary hover:bg-emerald-400 text-black font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all active:scale-95 shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Crear el Primer Equipo</span>
            </button>
          </div>
        ) : (
          /* Team Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {teams.map((team) => {
              const isFull = team.membersCount >= team.maxMembers;

              return (
                <div
                  key={team.id}
                  className="bg-card rounded-2xl p-5 border border-gray-800/60 shadow-lg flex flex-col gap-4 relative overflow-hidden group hover:border-secondary/50 transition-colors"
                >
                  {/* Decorative glow effect */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-colors"></div>

                  <div className="flex justify-between items-start z-10 gap-2">
                    <h3 className="text-lg font-bold text-white truncate" title={team.name}>
                      {team.name}
                    </h3>
                    <div
                      className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 ${
                        isFull ? 'bg-red-500/20 text-red-400' : 'bg-secondary/20 text-secondary'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {team.membersCount}/{team.maxMembers}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-800 rounded-full h-1.5 mt-1 z-10 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        isFull ? 'bg-red-500' : 'bg-secondary'
                      }`}
                      style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
                    ></div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto pt-2 z-10 flex flex-col gap-2">
                    {/* Botón Ver Integrantes */}
                    <button
                      onClick={() => handleOpenMembersModal(team)}
                      className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-[#222e4d]/70 hover:bg-[#2a395f] text-gray-200 hover:text-white border border-gray-700/50 hover:border-secondary/40 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
                    >
                      <Eye className="w-3.5 h-3.5 text-secondary" />
                      <span>Ver Integrantes ({team.membersCount})</span>
                    </button>

                    {/* Botón Unirse al equipo */}
                    <button
                      disabled={isFull}
                      onClick={() => handleOpenJoinModal(team.name)}
                      className={`w-full py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all text-sm ${
                        isFull
                          ? 'bg-gray-800/80 text-gray-500 cursor-not-allowed'
                          : 'bg-white/10 hover:bg-secondary hover:text-black text-white cursor-pointer active:scale-95'
                      }`}
                    >
                      {isFull ? (
                        <>
                          <Lock className="w-4 h-4" /> Equipo Lleno
                        </>
                      ) : (
                        <>
                          Unirse al equipo <ChevronRight className="w-4 h-4" />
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
        <div className="flex items-center justify-center gap-2 text-xs text-textMuted/60 py-4">
          <Zap className="w-3.5 h-3.5 text-secondary" />
          <span>Sincronización optimizada en segundo plano con enlaces instantáneos a WhatsApp.</span>
        </div>
      </main>
    </div>
  );
}
