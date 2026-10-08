import type { MouseEvent } from 'react';
import { X, Users, GraduationCap, Mail, AtSign, ChevronRight, UserPlus, Phone, Terminal } from 'lucide-react';
import type { Team } from '../types';
import { CyberBarcode } from './CyberBarcode';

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
    const message = `¡Hola ${memberName}! Te contacto desde la plataforma Agrotech Challenge 2026 sobre el equipo "${team.name}".`;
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
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="bg-black/90 border border-green-500/40 w-full max-w-xl rounded-xl shadow-[0_0_35px_rgba(34,197,94,0.25)] overflow-hidden my-8 relative cyber-card backdrop-blur-xl">
        {/* Glow de fondo Cyberpunk Verde y Morado */}
        <div className="absolute top-0 right-0 w-64 h-32 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-32 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Cyber corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-green-400"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-purple-500"></div>
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-purple-500"></div>
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-green-400"></div>

        {/* Header */}
        <div className="p-6 border-b border-green-500/20 flex items-start justify-between relative z-10 bg-zinc-950/80 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border border-green-500/40 bg-green-500/10 text-green-400">
                // SQUAD_TELEMETRY
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider uppercase border ${
                  isFull
                    ? 'border-purple-500/40 bg-purple-500/10 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                    : 'border-green-500/40 bg-green-500/10 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                }`}
              >
                {team.membersCount}/{team.maxMembers} {isFull ? 'CAPACIDAD_MÁXIMA' : 'CUPOS_DISPONIBLES'}
              </span>
              <CyberBarcode label="NET-DATA" />
            </div>
            <h2 className="text-2xl font-black text-gray-100 tracking-wider uppercase font-sans">{team.name}</h2>
            <p className="text-xs text-green-50/70 mt-1">
              Registro biométrico y de enlace directo vía protocolo WhatsApp.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-zinc-500 hover:text-purple-400 hover:bg-purple-950/30 transition-colors shrink-0 cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar de capacidad */}
        <div className="w-full bg-black h-1.5 border-y border-green-500/20">
          <div
            className={`h-full transition-all duration-500 ${
              isFull
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]'
                : 'bg-gradient-to-r from-green-500 to-emerald-400 shadow-[0_0_10px_rgba(34,197,94,0.6)]'
            }`}
            style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
          ></div>
        </div>

        {/* Members List */}
        <div className="p-6 max-h-[58vh] overflow-y-auto space-y-3 relative z-10">
          {members.length === 0 ? (
            <div className="text-center py-10 bg-black/50 border border-green-500/20 rounded p-6">
              <Users className="w-8 h-8 text-green-500/40 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-100">Sin tripulación registrada</p>
              <p className="text-xs text-green-50/70 mt-1">
                Este nodo aún no cuenta con integrantes vinculados.
              </p>
            </div>
          ) : (
            members.map((member, index) => {
              const cleanInstagram = member.instagram?.replace(/^@/, '');
              const hasPhone = Boolean(member.phone && member.phone.trim());

              return (
                <div
                  key={index}
                  className="bg-zinc-950/80 hover:bg-black/90 border border-green-500/25 hover:border-purple-500/60 rounded p-3.5 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] relative"
                >
                  {/* Left: Avatar + Info */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-black border border-green-500/50 group-hover:border-purple-500 flex items-center justify-center font-mono font-bold text-green-400 group-hover:text-purple-400 text-xs shrink-0 shadow-[0_0_10px_rgba(34,197,94,0.2)] group-hover:shadow-[0_0_10px_rgba(168,85,247,0.4)] transition-all">
                      {getInitials(member.fullName || 'ID')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-zinc-500">[{String(index + 1).padStart(2, '0')}]</span>
                        <h4 className="text-sm font-bold text-gray-100 group-hover:text-green-300 transition-colors">
                          {member.fullName}
                        </h4>
                      </div>
                      <p className="text-xs text-green-50/70 flex items-center gap-1.5 mt-0.5">
                        <GraduationCap className="w-3.5 h-3.5 text-green-400/70" />
                        <span>{member.career || 'Especialista'}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Contact Actions */}
                  <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-green-500/20">
                    {/* Botón WhatsApp Directo */}
                    {hasPhone ? (
                      <a
                        href={getWhatsAppLink(member.phone, member.fullName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold bg-transparent border border-green-500 text-green-400 hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent transition-all duration-300 active:scale-95 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                        title={`Transmitir mensaje por WhatsApp a ${member.fullName}`}
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>WHATSAPP</span>
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
                        <Phone className="w-3 h-3" /> NO_TERMINAL
                      </span>
                    )}

                    {/* Botón Instagram */}
                    {cleanInstagram && (
                      <a
                        href={`https://instagram.com/${cleanInstagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded text-xs text-purple-400 hover:text-white hover:bg-purple-950/40 border border-purple-500/40 transition-colors"
                        title={`Instagram @${cleanInstagram}`}
                        aria-label={`Instagram @${cleanInstagram}`}
                      >
                        <AtSign className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {/* Botón Correo */}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="p-1.5 rounded text-xs text-zinc-400 hover:text-green-300 hover:bg-green-950/40 border border-green-500/30 transition-colors"
                        title={member.email}
                        aria-label={`Enviar correo a ${member.email}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-green-500/20 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
          <div className="text-xs font-mono text-zinc-400 text-center sm:text-left flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-green-400" />
            {isFull ? (
              <span className="text-purple-400 font-bold uppercase tracking-wider">
                [SQUAD STATUS: COMPLETED (5/5)]
              </span>
            ) : (
              <span>
                CUPOS DISPONIBLES:{' '}
                <strong className="text-green-400 font-bold">
                  {team.maxMembers - team.membersCount}
                </strong>
              </span>
            )}
          </div>

          {!isFull && (
            <button
              onClick={() => onJoinTeam(team.name)}
              className="w-full sm:w-auto bg-transparent border-2 border-green-500 text-green-400 font-bold font-mono py-2 px-4 rounded text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] cursor-pointer active:scale-95"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>VINCULARSE A ESTE EQUIPO</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
