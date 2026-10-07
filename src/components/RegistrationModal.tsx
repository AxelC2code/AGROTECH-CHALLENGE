import { useState, useEffect } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { X, Users, User, GraduationCap, Phone, AtSign, Mail, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';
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
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="bg-[#0c0c0f] border border-zinc-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden my-8 relative">
        {/* Subtle Ambient Light */}
        <div className="absolute top-0 right-1/4 w-48 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="p-6 border-b border-zinc-800/80 flex items-center justify-between relative z-10 bg-zinc-950/60">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                {mode === 'create' ? 'Nuevo Equipo' : 'Inscripción'}
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">
              {mode === 'create' ? 'Crear Nuevo Equipo' : `Unirse a "${initialTeamName}"`}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {mode === 'create'
                ? 'Completa los datos del líder fundador para registrar tu equipo.'
                : 'Ingresa tus credenciales para incorporarte como nuevo integrante.'}
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors disabled:opacity-40"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 relative z-10 max-h-[75vh] overflow-y-auto">
          {/* Grupo */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              Nombre del Grupo
            </label>
            <input
              type="text"
              disabled={mode === 'join' || isLoading}
              value={formData.teamName}
              onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
              placeholder="Ej: AgroTech Innovators"
              className={`w-full px-3.5 py-2.5 rounded-md text-sm transition-all outline-none border ${
                mode === 'join'
                  ? 'bg-zinc-900/60 border-zinc-800 text-zinc-500 cursor-not-allowed font-mono'
                  : errors.teamName
                  ? 'bg-zinc-950 border-red-500/80 text-white focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'bg-zinc-950 border-zinc-800 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
              }`}
            />
            {mode === 'join' && (
              <span className="text-[11px] font-mono text-zinc-500 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500/70" /> Asignado al equipo seleccionado.
              </span>
            )}
            {errors.teamName && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.teamName}
              </p>
            )}
          </div>

          {/* Nombres y Apellidos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                Nombres
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ej: Daniel"
                className={`w-full px-3.5 py-2.5 rounded-md text-sm bg-zinc-950 transition-all outline-none border ${
                  errors.firstName
                    ? 'border-red-500/80 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                } text-white`}
              />
              {errors.firstName && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                Apellidos
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Ej: Rosas Vega"
                className={`w-full px-3.5 py-2.5 rounded-md text-sm bg-zinc-950 transition-all outline-none border ${
                  errors.lastName
                    ? 'border-red-500/80 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                    : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                } text-white`}
              />
              {errors.lastName && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Carrera */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
              Carrera Profesional
            </label>
            <input
              type="text"
              disabled={isLoading}
              value={formData.career}
              onChange={(e) => setFormData({ ...formData, career: e.target.value })}
              placeholder="Ej: Ingeniería Agrícola / Ciencias de la Computación"
              className={`w-full px-3.5 py-2.5 rounded-md text-sm bg-zinc-950 transition-all outline-none border ${
                errors.career
                  ? 'border-red-500/80 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
              } text-white`}
            />
            {errors.career && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.career}
              </p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              Teléfono (WhatsApp)
            </label>
            <input
              type="tel"
              inputMode="numeric"
              disabled={isLoading}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Ej: 987654321"
              className={`w-full px-3.5 py-2.5 rounded-md text-sm bg-zinc-950 font-mono transition-all outline-none border ${
                errors.phone
                  ? 'border-red-500/80 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
              } text-white`}
            />
            {errors.phone && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
              </p>
            )}
          </div>

          {/* Instagram (Opcional) */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <AtSign className="w-3.5 h-3.5 text-emerald-400" />
                Instagram
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">OPCIONAL</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-zinc-500 text-sm font-mono">@</span>
              <input
                type="text"
                disabled={isLoading}
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value.replace(/^@/, '') })
                }
                placeholder="usuario"
                className="w-full pl-8 pr-3.5 py-2.5 rounded-md text-sm bg-zinc-950 border border-zinc-800 text-white font-mono transition-all outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Correo Gmail */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              Correo Gmail
            </label>
            <input
              type="email"
              disabled={isLoading}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="tu.correo@gmail.com"
              className={`w-full px-3.5 py-2.5 rounded-md text-sm bg-zinc-950 font-mono transition-all outline-none border ${
                errors.email
                  ? 'border-red-500/80 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                  : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
              } text-white`}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
              </p>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-3 px-4 rounded-md tracking-tight flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.35)] active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-wait cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
                  <span>Sincronizando con Google Sheets...</span>
                </>
              ) : (
                <span>Confirmar Inscripción</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
