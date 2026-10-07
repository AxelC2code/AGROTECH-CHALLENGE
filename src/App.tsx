import { useState, useEffect, useCallback } from 'react';
import { Users, Plus, ChevronRight, Lock, Sparkles, Loader2, RefreshCw, AlertTriangle, Database } from 'lucide-react';
import type { Team, RegistrationFormData, ModalMode } from './types';
import { RegistrationModal } from './components/RegistrationModal';
import { Toast } from './components/Toast';

// =========================================================================
// CONFIGURACIÓN DE GOOGLE SHEETS
// Pega aquí la URL de tu Web App de Google Apps Script tras implementarla
// Ejemplo: 'https://script.google.com/macros/s/AKfycbx.../exec'
// =========================================================================
export const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbx8Dns7n9PLpPGwTSyVCpbhA4kKj0KUjtU3pN1O5gnM3af76KloK_JnHRu7sTPfJ88i/exec';

// Datos de respaldo en caso de que aún no se haya configurado la URL
const fallbackMockTeams: Team[] = [
  { id: '1', name: 'CodeCrafters', membersCount: 0, maxMembers: 5 },
  { id: '2', name: 'AgroInnovators', membersCount: 3, maxMembers: 5 },
  { id: '3', name: 'TechTitans', membersCount: 5, maxMembers: 5 },
  { id: '4', name: 'FutureFarmers', membersCount: 4, maxMembers: 5 },
];

export default function App() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoadingTeams, setIsLoadingTeams] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [selectedTeamName, setSelectedTeamName] = useState('');

  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [isToastOpen, setIsToastOpen] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastOpen(true);
  };

  // Función para obtener los equipos desde Google Sheets
  const fetchTeams = useCallback(async () => {
    setIsLoadingTeams(true);
    setFetchError(null);

    if (!GOOGLE_SHEETS_URL) {
      // Si la URL aún está vacía, mostramos los datos de prueba
      setTimeout(() => {
        setTeams(fallbackMockTeams);
        setIsLoadingTeams(false);
      }, 600);
      return;
    }

    try {
      const response = await fetch(GOOGLE_SHEETS_URL, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();

      // La respuesta puede ser directamente un array o un objeto con lista
      const teamList: Team[] = Array.isArray(data)
        ? data.map((t, idx) => ({
          id: t.id || String(idx + 1),
          name: t.name || t.Grupo || 'Equipo Sin Nombre',
          membersCount: Number(t.membersCount ?? t.integrantes ?? 0),
          maxMembers: Number(t.maxMembers ?? 5),
        }))
        : [];

      setTeams(teamList);
    } catch (err) {
      console.error('Error al obtener equipos de Google Sheets:', err);
      setFetchError('No se pudo conectar con Google Sheets. Revisa la URL o tu conexión.');
    } finally {
      setIsLoadingTeams(false);
    }
  }, []);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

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

  // Envío a Google Sheets vía POST
  const handleFormSubmit = async (data: RegistrationFormData, mode: ModalMode) => {
    console.log('--- Enviando datos a Google Sheets ---');
    console.log('Modo:', mode === 'create' ? 'Crear Nuevo Equipo' : 'Unirse al Equipo');
    console.log('Payload:', {
      Grupo: data.teamName,
      Nombres: data.firstName,
      Apellidos: data.lastName,
      Carrera: data.career,
      Telefono: data.phone,
      Instagram: data.instagram,
      Gmail: data.email,
    });

    if (GOOGLE_SHEETS_URL) {
      // POST hacia Google Apps Script (usamos text/plain y no-cors para evitar bloqueos por redirección de CORS)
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
    } else {
      // Simulación de espera de 2 segundos si aún no se configuró la URL
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }

    // Mensaje de éxito
    if (mode === 'create') {
      showToast(`¡Equipo "${data.teamName}" creado e inscrito con éxito!`);
    } else {
      showToast(`¡Te has unido exitosamente a "${data.teamName}"!`);
    }

    // Cerrar modal
    setIsModalOpen(false);

    // Refrescar la lista de equipos en tiempo real
    await fetchTeams();
  };

  return (
    <div className="min-h-screen bg-background text-textMain flex flex-col font-sans">
      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isOpen={isToastOpen}
        onClose={() => setIsToastOpen(false)}
      />

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialTeamName={selectedTeamName}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
      />

      {/* Header */}
      <header className="p-6 text-center border-b border-card shadow-sm sticky top-0 bg-background/90 backdrop-blur z-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Hackathon Edición 2026
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Agrotech <span className="text-secondary">Challenge 2026</span>
        </h1>
        <p className="text-textMuted mt-1 font-medium">Inscripciones y Gestión de Equipos</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-5xl mx-auto w-full flex flex-col gap-6">

        {/* Banner informativo de Google Sheets si la URL está vacía */}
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
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">Equipos Registrados</h2>
              <button
                onClick={() => fetchTeams()}
                disabled={isLoadingTeams}
                className="p-1.5 text-textMuted hover:text-white rounded-lg hover:bg-white/10 transition-colors disabled:opacity-40"
                title="Recargar equipos"
                aria-label="Recargar equipos"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingTeams ? 'animate-spin text-secondary' : ''}`} />
              </button>
            </div>
            <p className="text-xs text-textMuted mt-0.5">
              Únete a un grupo existente o forma el tuyo propio (máximo 5 integrantes).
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

        {/* Loading State */}
        {isLoadingTeams ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-4 border-card border-t-secondary animate-spin"></div>
              <Loader2 className="w-6 h-6 text-secondary absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-white">Cargando equipos en tiempo real...</p>
              <p className="text-xs text-textMuted mt-1">Sincronizando con Google Sheets</p>
            </div>
          </div>
        ) : fetchError ? (
          /* Error State */
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center flex flex-col items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-400" />
            <p className="text-sm font-semibold text-red-300">{fetchError}</p>
            <button
              onClick={() => fetchTeams()}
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
                      className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 ${isFull ? 'bg-red-500/20 text-red-400' : 'bg-secondary/20 text-secondary'
                        }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {team.membersCount}/{team.maxMembers}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-800 rounded-full h-1.5 mt-2 z-10 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${isFull ? 'bg-red-500' : 'bg-secondary'
                        }`}
                      style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
                    ></div>
                  </div>

                  <div className="mt-auto pt-2 z-10">
                    <button
                      disabled={isFull}
                      onClick={() => handleOpenJoinModal(team.name)}
                      className={`w-full py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${isFull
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
      </main>
    </div>
  );
}
