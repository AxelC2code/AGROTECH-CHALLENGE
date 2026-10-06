import { useState } from 'react';
import { Users, Plus, ChevronRight, Lock, Sparkles } from 'lucide-react';
import type { Team, RegistrationFormData, ModalMode } from './types';
import { RegistrationModal } from './components/RegistrationModal';
import { Toast } from './components/Toast';

const initialMockTeams: Team[] = [
  { id: '1', name: 'CodeCrafters', membersCount: 0, maxMembers: 5 },
  { id: '2', name: 'AgroInnovators', membersCount: 3, maxMembers: 5 },
  { id: '3', name: 'TechTitans', membersCount: 5, maxMembers: 5 },
  { id: '4', name: 'FutureFarmers', membersCount: 4, maxMembers: 5 },
];

export default function App() {
  const [teams, setTeams] = useState<Team[]>(initialMockTeams);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [selectedTeamName, setSelectedTeamName] = useState('');
  
  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [isToastOpen, setIsToastOpen] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastOpen(true);
    setTimeout(() => {
      setIsToastOpen(false);
    }, 4000);
  };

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

  const handleFormSubmitSuccess = (data: RegistrationFormData, mode: ModalMode) => {
    if (mode === 'create') {
      // Check if team already exists
      const existing = teams.find(
        (t) => t.name.trim().toLowerCase() === data.teamName.trim().toLowerCase()
      );

      if (existing) {
        setTeams((prev) =>
          prev.map((t) =>
            t.id === existing.id
              ? { ...t, membersCount: Math.min(t.maxMembers, t.membersCount + 1) }
              : t
          )
        );
      } else {
        const newTeam: Team = {
          id: Date.now().toString(),
          name: data.teamName.trim(),
          membersCount: 1,
          maxMembers: 5,
        };
        setTeams((prev) => [newTeam, ...prev]);
      }

      showToast(`Equipo "${data.teamName}" creado e inscrito con éxito.`);
    } else {
      // Join mode: increase member count
      setTeams((prev) =>
        prev.map((t) => {
          if (t.name.trim().toLowerCase() === data.teamName.trim().toLowerCase()) {
            return {
              ...t,
              membersCount: Math.min(t.maxMembers, t.membersCount + 1),
            };
          }
          return t;
        })
      );

      showToast(`¡Te has unido exitosamente al equipo "${data.teamName}"!`);
    }

    setIsModalOpen(false);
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
        onSubmitSuccess={handleFormSubmitSuccess}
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
        {/* Action Bar */}
        <div className="flex justify-between items-center mt-2 gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Equipos Disponibles</h2>
            <p className="text-xs text-textMuted">
              Únete a un grupo existente o forma el tuyo propio (máximo 5 integrantes).
            </p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="bg-primary hover:bg-purple-500 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95 shrink-0 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Crear Nuevo Equipo</span>
            <span className="sm:hidden">Crear</span>
          </button>
        </div>

        {/* Team Grid */}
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
                <div className="w-full bg-gray-800 rounded-full h-1.5 mt-2 z-10 overflow-hidden">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      isFull ? 'bg-red-500' : 'bg-secondary'
                    }`}
                    style={{ width: `${(team.membersCount / team.maxMembers) * 100}%` }}
                  ></div>
                </div>

                <div className="mt-auto pt-2 z-10">
                  <button
                    disabled={isFull}
                    onClick={() => handleOpenJoinModal(team.name)}
                    className={`w-full py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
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
      </main>
    </div>
  );
}
