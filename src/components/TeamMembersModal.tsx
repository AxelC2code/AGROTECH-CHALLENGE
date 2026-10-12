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
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="glass-panel-card w-full max-w-2xl rounded-3xl shadow-2xl shadow-green-950/20 overflow-hidden my-8 relative text-[#1E4B14] font-sans border border-white/80 transition-all duration-300">
        {/* Luces atmosféricas orgánicas (Agro-Modernismo) */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#4CA626]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#C11776]/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Encabezado del Modal */}
        <div className="p-6 sm:p-7 pb-4 flex items-start justify-between relative z-10 bg-white/40 backdrop-blur-md border-b border-gray-100 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="rounded-full py-0.5 px-3 bg-[#1E4B14]/10 text-[#1E4B14] text-[11px] font-tech font-bold uppercase tracking-wider border border-[#1E4B14]/15">
                Equipo #{String(team.id).slice(-4)}
              </span>
              <span
                className={`rounded-full py-0.5 px-3 text-[11px] font-tech font-bold uppercase tracking-wider border ${
                  isFull
                    ? 'bg-gray-100 text-gray-600 border-gray-200'
                    : 'bg-[#C11776]/10 text-[#C11776] border-[#C11776]/25'
                }`}
              >
                {team.membersCount}/{team.maxMembers} {isFull ? 'Equipo Completo' : 'Cupos Disponibles'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E4B14] tracking-tight font-sans leading-tight">
              {team.name}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-sans mt-1">
              Integrantes registrados y canales directos de coordinación.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 text-gray-500 hover:text-[#1E4B14] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Barra de progreso de capacidad */}
        <div className="px-6 sm:px-7 py-3 bg-white/30 border-b border-gray-100/80 relative z-10">
          <div className="flex items-center justify-between text-xs font-tech font-semibold text-gray-600 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#3E9422]" />
              <span>Ocupación del equipo</span>
            </span>
            <span className="font-bold text-[#1E4B14]">
              {team.membersCount} / {team.maxMembers} integrantes
            </span>
          </div>
          <div className="w-full bg-gray-200/80 rounded-full h-2 overflow-hidden border border-gray-200/50">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                isFull
                  ? 'bg-gray-400'
                  : 'bg-gradient-to-r from-[#4CA626] to-[#C11776]'
              }`}
              style={{ width: `${Math.min(100, (team.membersCount / team.maxMembers) * 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Lista de Integrantes con Alto Contraste y Padding Cómodo */}
        <div className="p-6 sm:p-7 max-h-[52vh] overflow-y-auto space-y-3.5 relative z-10 font-sans">
          {members.length === 0 ? (
            <div className="text-center py-10 bg-white/70 border border-white/90 rounded-2xl p-6 shadow-sm">
              <Users className="w-9 h-9 text-[#4CA626] mx-auto mb-2.5 opacity-80" />
              <p className="text-sm font-bold text-[#1E4B14]">Sin integrantes registrados</p>
              <p className="text-xs text-gray-500 mt-1">
                Este equipo aún no cuenta con miembros vinculados en la plataforma.
              </p>
            </div>
          ) : (
            members.map((member, index) => {
              const cleanInstagram = member.instagram?.replace(/^@/, '');
              const hasPhone = Boolean(member.phone && member.phone.trim());

              return (
                <div
                  key={index}
                  className="bg-white/95 hover:bg-white border border-gray-200/80 hover:border-[#4CA626]/50 rounded-2xl p-4 sm:p-4.5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 group"
                >
                  {/* Izquierda: Avatar con iniciales + Nombre y Especialidad */}
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#4CA626]/15 to-[#3E9422]/20 border border-[#4CA626]/30 text-[#1E4B14] flex items-center justify-center font-tech font-bold text-sm shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      {getInitials(member.fullName || 'ID')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-tech font-bold text-[#3E9422] bg-[#3E9422]/10 px-1.5 py-0.5 rounded">
                          #{index + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-gray-950 font-sans tracking-tight">
                          {member.fullName}
                        </h4>
                      </div>
                      <p className="text-xs font-semibold text-gray-600 flex items-center gap-1.5 mt-1 font-sans">
                        <GraduationCap className="w-3.5 h-3.5 text-[#3E9422] shrink-0" />
                        <span>{member.career || 'Especialista / Integrante'}</span>
                      </p>
                    </div>
                  </div>

                  {/* Derecha: Botones de Contacto Directo */}
                  <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100 shrink-0">
                    {/* Botón WhatsApp */}
                    {hasPhone ? (
                      <a
                        href={getWhatsAppLink(member.phone, member.fullName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-sans font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-sm shadow-[#25D366]/20 transition-all duration-200 active:scale-95 cursor-pointer"
                        title={`Conversar con ${member.fullName} por WhatsApp`}
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    ) : (
                      <span className="text-xs text-gray-400 font-sans flex items-center gap-1 px-2 py-1">
                        <Phone className="w-3 h-3" /> Sin teléfono
                      </span>
                    )}

                    {/* Botón Instagram */}
                    {cleanInstagram && (
                      <a
                        href={`https://instagram.com/${cleanInstagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-xs text-[#C11776] hover:text-white hover:bg-[#C11776] bg-[#C11776]/10 border border-[#C11776]/25 transition-all cursor-pointer"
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
                        className="p-2 rounded-xl text-xs text-[#1E4B14] hover:text-white hover:bg-[#1E4B14] bg-[#1E4B14]/10 border border-[#1E4B14]/20 transition-all cursor-pointer"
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

        {/* Footer del Modal */}
        <div className="p-5 sm:p-6 border-t border-gray-100 bg-white/70 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
          <div className="text-xs font-sans text-gray-600 text-center sm:text-left flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isFull ? 'bg-gray-400' : 'bg-[#4CA626] animate-pulse'}`} />
            {isFull ? (
              <span className="text-gray-600 font-bold">
                Equipo Completo ({team.membersCount}/{team.maxMembers})
              </span>
            ) : (
              <span>
                Cupos disponibles:{' '}
                <strong className="text-[#1E4B14] font-bold">
                  {team.maxMembers - team.membersCount} de {team.maxMembers}
                </strong>
              </span>
            )}
          </div>

          {!isFull && (
            <button
              onClick={() => onJoinTeam(team.name)}
              className="w-full sm:w-auto bg-[#C11776] hover:bg-[#A31163] text-white font-bold font-sans py-2.5 px-6 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-md shadow-[#C11776]/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Vincularse a este equipo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
