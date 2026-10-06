import { useState, useEffect } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { X, Users, User, GraduationCap, Phone, AtSign, Mail, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import type { RegistrationFormData, ModalMode } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  mode: ModalMode;
  initialTeamName?: string;
  onClose: () => void;
  onSubmitSuccess: (data: RegistrationFormData, mode: ModalMode) => void;
}

export function RegistrationModal({
  isOpen,
  mode,
  initialTeamName = '',
  onClose,
  onSubmitSuccess,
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
      newErrors.teamName = 'El nombre del grupo es obligatorio';
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    }

    if (!formData.career.trim()) {
      newErrors.career = 'La carrera es obligatoria';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Ingresa un número telefónico válido';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es obligatorio';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Ingresa un formato de correo válido (ej. usuario@gmail.com)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    // Simulate 2 seconds loading
    setTimeout(() => {
      console.log('--- Datos de Inscripción Enviados ---');
      console.log('Modo:', mode === 'create' ? 'Crear Nuevo Equipo' : 'Unirse al Equipo');
      console.log('Datos:', formData);

      setIsLoading(false);
      onSubmitSuccess(formData, mode);
    }, 2000);
  };

  const handleOverlayClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="bg-[#131b2e] border border-gray-700/60 w-full max-w-lg rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.15)] overflow-hidden my-8 relative">
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-secondary/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="p-6 border-b border-gray-800/80 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-primary/20 text-primary border border-primary/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">
                {mode === 'create' ? 'Crear Nuevo Equipo' : 'Unirse al Equipo'}
              </h2>
              <p className="text-xs text-textMuted mt-0.5">
                {mode === 'create'
                  ? 'Registra tu nuevo grupo para el Agrotech Challenge'
                  : `Inscríbete como nuevo integrante de ${initialTeamName}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-2 rounded-xl text-textMuted hover:text-white hover:bg-white/10 transition-colors disabled:opacity-40"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 relative z-10 max-h-[75vh] overflow-y-auto">
          {/* Grupo */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-secondary" />
              Nombre del Grupo
            </label>
            <input
              type="text"
              disabled={mode === 'join' || isLoading}
              value={formData.teamName}
              onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
              placeholder="Ej: BioHackers 2026"
              className={`w-full px-4 py-3 rounded-xl text-sm transition-all outline-none border ${
                mode === 'join'
                  ? 'bg-gray-800/60 border-gray-700/60 text-gray-400 cursor-not-allowed'
                  : errors.teamName
                  ? 'bg-[#182239] border-red-500/70 text-white focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'bg-[#182239] border-gray-700/70 text-white focus:border-primary focus:ring-1 focus:ring-primary'
              }`}
            />
            {mode === 'join' && (
              <span className="text-[11px] text-textMuted/70 mt-1 block">
                🔒 El equipo está seleccionado automáticamente.
              </span>
            )}
            {errors.teamName && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.teamName}
              </p>
            )}
          </div>

          {/* Nombres y Apellidos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-secondary" />
                Nombres
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ej: Ana María"
                className={`w-full px-4 py-3 rounded-xl text-sm bg-[#182239] transition-all outline-none border ${
                  errors.firstName
                    ? 'border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-gray-700/70 focus:border-primary focus:ring-1 focus:ring-primary'
                } text-white`}
              />
              {errors.firstName && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-secondary" />
                Apellidos
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Ej: Gómez Rivas"
                className={`w-full px-4 py-3 rounded-xl text-sm bg-[#182239] transition-all outline-none border ${
                  errors.lastName
                    ? 'border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-gray-700/70 focus:border-primary focus:ring-1 focus:ring-primary'
                } text-white`}
              />
              {errors.lastName && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Carrera */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-secondary" />
              Carrera
            </label>
            <input
              type="text"
              disabled={isLoading}
              value={formData.career}
              onChange={(e) => setFormData({ ...formData, career: e.target.value })}
              placeholder="Ej: Ingeniería Agrícola / Sistemas"
              className={`w-full px-4 py-3 rounded-xl text-sm bg-[#182239] transition-all outline-none border ${
                errors.career
                  ? 'border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-gray-700/70 focus:border-primary focus:ring-1 focus:ring-primary'
              } text-white`}
            />
            {errors.career && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.career}
              </p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-secondary" />
              Teléfono
            </label>
            <input
              type="tel"
              inputMode="numeric"
              disabled={isLoading}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Ej: +51 987654321"
              className={`w-full px-4 py-3 rounded-xl text-sm bg-[#182239] transition-all outline-none border ${
                errors.phone
                  ? 'border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-gray-700/70 focus:border-primary focus:ring-1 focus:ring-primary'
              } text-white`}
            />
            {errors.phone && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
              </p>
            )}
          </div>

          {/* Instagram (Opcional) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <AtSign className="w-3.5 h-3.5 text-secondary" />
                Instagram
              </span>
              <span className="text-[11px] font-normal text-textMuted/60 uppercase">Opcional</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-textMuted text-sm">@</span>
              <input
                type="text"
                disabled={isLoading}
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value.replace(/^@/, '') })
                }
                placeholder="usuario"
                className="w-full pl-8 pr-4 py-3 rounded-xl text-sm bg-[#182239] border border-gray-700/70 text-white transition-all outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Correo Gmail */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-secondary" />
              Correo Gmail
            </label>
            <input
              type="email"
              disabled={isLoading}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="tu.nombre@gmail.com"
              className={`w-full px-4 py-3 rounded-xl text-sm bg-[#182239] transition-all outline-none border ${
                errors.email
                  ? 'border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-gray-700/70 focus:border-primary focus:ring-1 focus:ring-primary'
              } text-white`}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
              </p>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-purple-500 hover:to-primary text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-wait cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span>Procesando inscripción...</span>
                </>
              ) : (
                <span>Inscribirme</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
