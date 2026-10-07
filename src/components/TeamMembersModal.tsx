import type { MouseEvent } from 'react';
import { X, Users, GraduationCap, Mail, AtSign, ChevronRight, UserPlus, Phone } from 'lucide-react';
import type { Team } from '../types';

interface TeamMembersModalProps {
  isOpen: boolean;
  team: Team | null;
  onClose: () => void;
  onJoinTeam: (teamName: string) => void;
}

function WhatsAppIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function TeamMembersModal({
  isOpen,
  team,
  onClose,
  onJoinTeam,
}: TeamMembersModalProps) {
  if (!isOpen || !team) return null;

  const members = team.members || [];
  const isFull = team.membersCount >= team.maxMembers;

  const handleOverlayClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getWhatsAppLink = (phone: string, memberName: string) => {
    let digits = phone.replace(/\D/g, '');
    if (digits.length === 9) {
      digits = '51' + digits;
    }
    const message = `¡Hola ${memberName}! Te escribo desde el Agrotech Challenge 2026 sobre el equipo "${team.name}".`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  };

  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');
  };

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="bg-[#0c0c0f] border border-zinc-800 w-full max-w-xl rounded-xl shadow-2xl overflow-hidden my-8 relative">
        {/* Subtle Ambient Light */}
        <div className="absolute top-0 right-1/4 w-48 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="p-6 border-b border-zinc-800/80 flex items-start justify-between relative z-10 bg-zinc-950/60 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400">
                Detalle de Equipo
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase border ${
                  isFull
                    ? 'border-red-500/30 bg-red-500/10 text-red-400'
                    : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                }`}
              >
                {team.membersCount}/{team.maxMembers} {isFull ? 'LLENO' : 'DISPONIBLE'}
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">{team.name}</h2>
            <p className="text-xs text-zinc-400 mt-1">
              Conoce el perfil de los integrantes y coordina directamente vía WhatsApp.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors shrink-0"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-zinc-900 h-1">
          <div
            className={`h-1 transition-all duration-500 ${isFull ? 'bg-red-500' : 'bg-emerald-500'}`}
            style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
          ></div>
        </div>

        {/* Members List */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-2.5 relative z-10">
          {members.length === 0 ? (
            <div className="text-center py-10 bg-zinc-950/40 border border-zinc-800/80 rounded-md p-6">
              <Users className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-white">Sin integrantes registrados aún</p>
              <p className="text-xs text-zinc-500 mt-1">
                Sé el primer participante en unirte a este grupo.
              </p>
            </div>
          ) : (
            members.map((member, index) => {
              const cleanInstagram = member.instagram?.replace(/^@/, '');
              const hasPhone = Boolean(member.phone && member.phone.trim());

              return (
                <div
                  key={index}
                  className="bg-zinc-950/70 hover:bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 rounded-md p-3.5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  {/* Left: Avatar + Info */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono font-bold text-emerald-400 text-xs shrink-0">
                      {getInitials(member.fullName || 'Participante')}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {member.fullName}
                      </h4>
                      <p className="text-xs text-zinc-400 flex items-center gap-1.5 mt-0.5">
                        <GraduationCap className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{member.career || 'Estudiante'}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Contact Actions */}
                  <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/60">
                    {/* Botón WhatsApp */}
                    {hasPhone ? (
                      <a
                        href={getWhatsAppLink(member.phone, member.fullName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-zinc-950 border border-emerald-500/30 transition-all active:scale-95 shadow-sm"
                        title={`Chatear con ${member.fullName} por WhatsApp`}
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-600 font-mono flex items-center gap-1">
                        <Phone className="w-3 h-3" /> Sin teléfono
                      </span>
                    )}

                    {/* Botón Instagram */}
                    {cleanInstagram && (
                      <a
                        href={`https://instagram.com/${cleanInstagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md text-xs text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800 transition-colors"
                        title={`Instagram @${cleanInstagram}`}
                        aria-label={`Instagram @${cleanInstagram}`}
                      >
                        <AtSign className="w-3.5 h-3.5 text-zinc-300" />
                      </a>
                    )}

                    {/* Botón Correo */}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="p-1.5 rounded-md text-xs text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800 transition-colors"
                        title={member.email}
                        aria-label={`Enviar correo a ${member.email}`}
                      >
                        <Mail className="w-3.5 h-3.5 text-zinc-300" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-800/80 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
          <div className="text-xs font-mono text-zinc-500 text-center sm:text-left">
            {isFull ? (
              <span className="text-red-400 font-semibold uppercase">Equipo Completo (5/5)</span>
            ) : (
              <span>
                Quedan <strong className="text-emerald-400">{team.maxMembers - team.membersCount}</strong> cupos disponibles
              </span>
            )}
          </div>

          {!isFull && (
            <button
              onClick={() => {
                onClose();
                onJoinTeam(team.name);
              }}
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-2 px-4 rounded-md flex items-center justify-center gap-1.5 text-xs tracking-tight shadow-[0_0_15px_rgba(16,185,129,0.25)] active:scale-95 transition-all cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Unirme a este equipo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
