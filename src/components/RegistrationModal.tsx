import { useState, useEffect } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import {
  X,
  Users,
  User,
  GraduationCap,
  Phone,
  AtSign,
  Mail,
  Loader2,
  AlertCircle,
  Plus,
  UserPlus,
  ShieldCheck,
} from 'lucide-react';
import type { RegistrationFormData, ModalMode } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  mode: ModalMode;
  initialTeamName?: string;
  onClose: () => void;
  onSubmit: (data: RegistrationFormData, mode: ModalMode) => Promise<void>;
}

export function RegistrationModal({
  isOpen,
  mode,
  initialTeamName = '',
  onClose,
  onSubmit,
}: RegistrationModalProps) {
  const [formData, setFormData] = useState<RegistrationFormData>({
    teamName: '',
    firstName: '',
    lastName: '',
    career: '',
    phone: '',
    instagram: '',
    email: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        teamName: mode === 'join' ? initialTeamName : '',
        firstName: '',
        lastName: '',
        career: '',
        phone: '',
        instagram: '',
        email: '',
      });
      setErrors({});
      setIsLoading(false);
    }
  }, [isOpen, mode, initialTeamName]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof RegistrationFormData, string>> = {};

    if (!formData.teamName.trim()) {
      newErrors.teamName = 'El nombre del equipo es obligatorio';
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    }

    if (!formData.career.trim()) {
      newErrors.career = 'La especialidad o carrera es obligatoria';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono de contacto es obligatorio';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Formato telefónico inválido';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es obligatorio';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Formato de correo no válido (ej. usuario@gmail.com)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    try {
      await onSubmit(formData, mode);
    } catch (err) {
      console.error('Error al enviar formulario:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOverlayClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="glass-panel-card w-full max-w-xl rounded-3xl shadow-2xl shadow-green-950/20 overflow-hidden my-8 relative text-[#1E4B14] font-sans border border-white/80 transition-all duration-300">
        {/* Luces atmosféricas orgánicas (Agro-Modernismo) */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#4CA626]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#C11776]/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Encabezado del Modal */}
        <div className="p-6 sm:p-7 pb-4 flex items-start justify-between relative z-10 bg-white/40 backdrop-blur-md border-b border-gray-100 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span
                className={`rounded-full py-0.5 px-3 text-[11px] font-tech font-bold uppercase tracking-wider border ${
                  mode === 'create'
                    ? 'bg-[#4CA626]/10 text-[#1E4B14] border-[#4CA626]/20'
                    : 'bg-[#C11776]/10 text-[#C11776] border-[#C11776]/25'
                }`}
              >
                {mode === 'create' ? 'Nuevo Equipo' : 'Unirse al Equipo'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E4B14] tracking-tight font-sans leading-tight">
              {mode === 'create' ? 'Registrar Equipo' : `Vincularse a "${initialTeamName}"`}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-sans mt-1">
              {mode === 'create'
                ? 'Registra los datos del líder para fundar tu equipo en el AgroTech Challenge 2026.'
                : 'Ingresa tus datos personales para incorporarte a este escuadrón.'}
            </p>
          </div>

          <button
            onClick={onClose}
            disabled={isLoading}
            className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 text-gray-500 hover:text-[#1E4B14] flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-40"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo del Formulario */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4 relative z-10 max-h-[72vh] overflow-y-auto font-sans">
          {/* Nombre del Grupo / Escuadrón */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center justify-between font-sans">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#3E9422]" />
                Nombre del Equipo
              </span>
              {mode === 'join' && (
                <span className="text-[11px] text-[#C11776] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Equipo fijado
                </span>
              )}
            </label>
            <input
              type="text"
              disabled={mode === 'join' || isLoading}
              value={formData.teamName}
              onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
              placeholder="Ej: AgroTech Innovators"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm transition-all outline-none font-sans border ${
                mode === 'join'
                  ? 'bg-gray-100/90 border-gray-200 text-gray-600 font-medium cursor-not-allowed'
                  : errors.teamName
                  ? 'bg-red-50/20 border-red-400 text-gray-900 focus:ring-2 focus:ring-red-200/50'
                  : 'bg-white/90 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20'
              } shadow-sm`}
            />
            {errors.teamName && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-sans">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.teamName}
              </p>
            )}
          </div>

          {/* Nombres y Apellidos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center gap-1.5 font-sans">
                <User className="w-3.5 h-3.5 text-[#3E9422]" />
                Nombres
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ej: Daniel"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/90 font-sans transition-all outline-none border shadow-sm ${
                  errors.firstName
                    ? 'bg-red-50/20 border-red-400 text-gray-900 focus:ring-2 focus:ring-red-200/50'
                    : 'border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20'
                }`}
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-sans">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center gap-1.5 font-sans">
                <User className="w-3.5 h-3.5 text-[#3E9422]" />
                Apellidos
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Ej: Vega"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/90 font-sans transition-all outline-none border shadow-sm ${
                  errors.lastName
                    ? 'bg-red-50/20 border-red-400 text-gray-900 focus:ring-2 focus:ring-red-200/50'
                    : 'border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20'
                }`}
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-sans">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Carrera / Especialidad */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center gap-1.5 font-sans">
              <GraduationCap className="w-3.5 h-3.5 text-[#3E9422]" />
              Especialidad / Carrera
            </label>
            <input
              type="text"
              disabled={isLoading}
              value={formData.career}
              onChange={(e) => setFormData({ ...formData, career: e.target.value })}
              placeholder="Ej: Ing. Agrícola / Sistemas / Biotecnología"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/90 font-sans transition-all outline-none border shadow-sm ${
                errors.career
                  ? 'bg-red-50/20 border-red-400 text-gray-900 focus:ring-2 focus:ring-red-200/50'
                  : 'border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20'
              }`}
            />
            {errors.career && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-sans">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.career}
              </p>
            )}
          </div>

          {/* Teléfono WhatsApp */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center justify-between font-sans">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#3E9422]" />
                Teléfono de Contacto (WhatsApp)
              </span>
              <span className="text-[11px] text-gray-500 font-tech">Coordinación directa</span>
            </label>
            <input
              type="tel"
              inputMode="numeric"
              disabled={isLoading}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Ej: 987654321"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/90 font-sans transition-all outline-none border shadow-sm ${
                errors.phone
                  ? 'bg-red-50/20 border-red-400 text-gray-900 focus:ring-2 focus:ring-red-200/50'
                  : 'border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20'
              }`}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-sans">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
              </p>
            )}
          </div>

          {/* Instagram (Opcional) */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center justify-between font-sans">
              <span className="flex items-center gap-1.5">
                <AtSign className="w-3.5 h-3.5 text-[#C11776]" />
                Instagram
              </span>
              <span className="text-[11px] text-[#C11776] font-semibold">Opcional</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400 text-sm font-sans">@</span>
              <input
                type="text"
                disabled={isLoading}
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value.replace(/^@/, '') })
                }
                placeholder="tu_usuario"
                className="w-full pl-8 pr-3.5 py-2.5 rounded-xl text-sm bg-white/90 border border-gray-200 text-gray-900 placeholder:text-gray-400 font-sans transition-all outline-none shadow-sm focus:bg-white focus:border-[#C11776] focus:ring-2 focus:ring-[#C11776]/20"
              />
            </div>
          </div>

          {/* Correo Gmail */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5 flex items-center justify-between font-sans">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#3E9422]" />
                Correo Electrónico (Gmail)
              </span>
              <span className="text-[11px] text-gray-500 font-tech">Avisos oficiales</span>
            </label>
            <input
              type="email"
              disabled={isLoading}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="agrotech.user@gmail.com"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/90 font-sans transition-all outline-none border shadow-sm ${
                errors.email
                  ? 'bg-red-50/20 border-red-400 text-gray-900 focus:ring-2 focus:ring-red-200/50'
                  : 'border-gray-200 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4CA626] focus:ring-2 focus:ring-[#4CA626]/20'
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-sans">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
              </p>
            )}
          </div>

          {/* Botón de Envío Principal CTA (Magenta Bio-Tech) */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#C11776] hover:bg-[#A31163] text-white font-bold py-3.5 px-6 rounded-full font-sans text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#C11776]/25 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 disabled:cursor-wait cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Procesando registro...</span>
                </>
              ) : mode === 'create' ? (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Crear y Registrar Equipo</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Completar Vinculación</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-gray-500 text-center font-sans mt-2.5">
              Los datos serán verificados para la acreditación en el AgroTech Challenge 2026.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
