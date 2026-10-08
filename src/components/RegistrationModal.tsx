import { useState, useEffect } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { X, Users, User, GraduationCap, Phone, AtSign, Mail, Loader2, AlertCircle, ShieldCheck, Cpu } from 'lucide-react';
import type { RegistrationFormData, ModalMode } from '../types';
import { CyberBarcode } from './CyberBarcode';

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
      newErrors.teamName = 'El identificador del grupo es obligatorio';
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es requerido';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es requerido';
    }

    if (!formData.career.trim()) {
      newErrors.career = 'La especialidad académica es requerida';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono de enlace es requerido';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Formato telefónico inválido';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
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
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="bg-black/90 border border-green-500/40 w-full max-w-lg rounded-xl shadow-[0_0_35px_rgba(34,197,94,0.25)] overflow-hidden my-8 relative cyber-card backdrop-blur-xl">
        {/* Glow de fondo Cyberpunk Verde y Morado */}
        <div className="absolute top-0 right-0 w-64 h-32 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-32 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Cyber corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-green-400"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-purple-500"></div>
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-purple-500"></div>
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-green-400"></div>

        {/* Header */}
        <div className="p-6 border-b border-green-500/20 flex items-center justify-between relative z-10 bg-zinc-950/80">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border border-green-500/40 bg-green-500/10 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                {mode === 'create' ? '// NODE_CREATION' : '// ACCESS_REQUEST'}
              </span>
              <CyberBarcode label="AGRO-NET" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-wider text-gray-100 font-sans uppercase">
              {mode === 'create' ? 'Inicializar Equipo' : `Vincularse a "${initialTeamName}"`}
            </h2>
            <p className="text-xs text-green-50/70 mt-1">
              {mode === 'create'
                ? 'Registra las credenciales del nodo líder para desplegar tu equipo.'
                : 'Ingresa tus datos para autorizar tu incorporación a este grupo.'}
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-1.5 rounded text-zinc-500 hover:text-purple-400 hover:bg-purple-950/30 transition-colors disabled:opacity-40 cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 relative z-10 max-h-[75vh] overflow-y-auto">
          {/* Grupo */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-green-400" />
                Nombre del Grupo / Escuadrón
              </span>
              <span className="text-[9px] text-zinc-500 font-mono">[NODE_NAME]</span>
            </label>
            <input
              type="text"
              disabled={mode === 'join' || isLoading}
              value={formData.teamName}
              onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
              placeholder="Ej: Quantum Farmers"
              className={`w-full px-3.5 py-2.5 rounded text-sm transition-all outline-none font-mono border ${
                mode === 'join'
                  ? 'bg-zinc-950/90 border-green-500/20 text-zinc-400 cursor-not-allowed'
                  : errors.teamName
                  ? 'bg-black border-red-500/80 text-white focus:border-red-400 focus:shadow-[0_0_10px_rgba(239,68,68,0.3)]'
                  : 'bg-black/90 border-green-500/30 text-gray-100 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
              }`}
            />
            {mode === 'join' && (
              <span className="text-[11px] font-mono text-purple-400/80 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-purple-400" /> Canal de vinculación bloqueado para este equipo.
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
              <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-green-400" />
                Nombres
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ej: Daniel"
                className={`w-full px-3.5 py-2.5 rounded text-sm bg-black/90 font-mono transition-all outline-none border ${
                  errors.firstName
                    ? 'border-red-500/80 focus:border-red-400'
                    : 'border-green-500/30 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
                } text-gray-100`}
              />
              {errors.firstName && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-green-400" />
                Apellidos
              </label>
              <input
                type="text"
                disabled={isLoading}
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Ej: Vega"
                className={`w-full px-3.5 py-2.5 rounded text-sm bg-black/90 font-mono transition-all outline-none border ${
                  errors.lastName
                    ? 'border-red-500/80 focus:border-red-400'
                    : 'border-green-500/30 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
                } text-gray-100`}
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
            <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-green-400" />
              Especialidad / Carrera
            </label>
            <input
              type="text"
              disabled={isLoading}
              value={formData.career}
              onChange={(e) => setFormData({ ...formData, career: e.target.value })}
              placeholder="Ej: Ciberseguridad / Biotecnología / Ing. Agrícola"
              className={`w-full px-3.5 py-2.5 rounded text-sm bg-black/90 font-mono transition-all outline-none border ${
                errors.career
                  ? 'border-red-500/80 focus:border-red-400'
                  : 'border-green-500/30 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
              } text-gray-100`}
            />
            {errors.career && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.career}
              </p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-green-400" />
                Terminal WhatsApp
              </span>
              <span className="text-[9px] text-zinc-500 font-mono">[DIRECT_COMMS]</span>
            </label>
            <input
              type="tel"
              inputMode="numeric"
              disabled={isLoading}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Ej: 987654321"
              className={`w-full px-3.5 py-2.5 rounded text-sm bg-black/90 font-mono transition-all outline-none border ${
                errors.phone
                  ? 'border-red-500/80 focus:border-red-400'
                  : 'border-green-500/30 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
              } text-gray-100`}
            />
            {errors.phone && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
              </p>
            )}
          </div>

          {/* Instagram (Opcional) */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <AtSign className="w-3.5 h-3.5 text-purple-400" />
                Instagram
              </span>
              <span className="text-[9px] text-purple-400/80 font-mono">// OPTIONAL</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-purple-400 text-sm font-mono">@</span>
              <input
                type="text"
                disabled={isLoading}
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value.replace(/^@/, '') })
                }
                placeholder="cyber_handle"
                className="w-full pl-8 pr-3.5 py-2.5 rounded text-sm bg-black/90 border border-green-500/30 text-gray-100 font-mono transition-all outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]"
              />
            </div>
          </div>

          {/* Correo Gmail */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-widest text-green-400 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-green-400" />
              Dirección de Correo Gmail
            </label>
            <input
              type="email"
              disabled={isLoading}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="agrotech.user@gmail.com"
              className={`w-full px-3.5 py-2.5 rounded text-sm bg-black/90 font-mono transition-all outline-none border ${
                errors.email
                  ? 'border-red-500/80 focus:border-red-400'
                  : 'border-green-500/30 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
              } text-gray-100`}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
              </p>
            )}
          </div>

          {/* Action Button - Cyberpunk Styled Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-transparent border-2 border-green-500 text-green-400 font-bold py-3 px-4 rounded font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:bg-gradient-to-r hover:from-green-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 disabled:cursor-wait cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-green-400" />
                  <span>TRANSMITIENDO DATOS AL NÚCLEO...</span>
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" />
                  <span>EJECUTAR INSCRIPCIÓN</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
