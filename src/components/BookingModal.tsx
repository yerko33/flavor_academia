import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { BOOKING_OPTIONS, WHATSAPP_PHONE } from '../data/academyData';

interface BookingModalProps {
  isOpen: boolean;
  initialOption: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialOption, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [selectedOption, setSelectedOption] = useState(initialOption || BOOKING_OPTIONS[0]);
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedOption(initialOption || BOOKING_OPTIONS[0]);
      setError('');
      setSubmittedMessage('');
      setCopied(false);
    }
  }, [isOpen, initialOption]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digits = whatsapp.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Ingresa tu nombre para poder dirigirnos a ti.');
      return;
    }

    if (digits.length < 8) {
      setError('Ingresa un número de WhatsApp válido (ej. +56 9 1234 5678).');
      return;
    }

    setError('');
    const prefilled = `¡Hola Flavor Valdivia! Soy ${trimmedName} (WhatsApp: ${whatsapp.trim()}) y me interesa reservar cupo para: ${selectedOption}. ¿Me cuentan cómo confirmar?`;
    setSubmittedMessage(prefilled);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(submittedMessage)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#13131C] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario"
          className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
        >
          <X className="h-5 w-5" />
        </button>

        {!submittedMessage ? (
          <>
            <p className="text-xs font-semibold text-[#FF007F]">Reserva rápida · Valdivia</p>
            <h2
              id="booking-modal-title"
              className="mt-1.5 pr-8 font-display text-2xl font-bold text-white"
            >
              Agenda tu Clase de Prueba
            </h2>
            <p className="mt-2 text-sm text-zinc-300">
              Completa tus datos y te preparamos el mensaje directo para confirmar tu cupo por
              WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="booking-name" className="block text-xs font-semibold text-zinc-300">
                  Nombre completo
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Camila Rojas"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0B10] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#FF007F] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-whatsapp"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Tu WhatsApp
                </label>
                <input
                  id="booking-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+56 9 8765 4321"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0B10] px-4 py-3 text-sm tabular-nums text-white placeholder:text-zinc-500 focus:border-[#FF007F] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-option"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Nivel, horario o evento de interés
                </label>
                <select
                  id="booking-option"
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0B10] px-4 py-3 text-sm text-white focus:border-[#FF007F] focus:outline-none"
                >
                  {!BOOKING_OPTIONS.includes(selectedOption) && (
                    <option value={selectedOption}>{selectedOption}</option>
                  )}
                  {BOOKING_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#FF5E00]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="bg-flavor-gradient hover:bg-flavor-gradient-hover mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Continuar a WhatsApp
              </button>
            </form>
          </>
        ) : (
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>

            <h2
              id="booking-modal-title"
              className="mt-4 font-display text-2xl font-bold text-white"
            >
              Tu mensaje está listo para enviar
            </h2>
            <p className="mt-2 text-sm text-zinc-300">
              Presiona el botón para abrir WhatsApp con tu solicitud prellenada y coordinar tu
              asistencia en Flavor Valdivia.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0B10] p-4 text-sm leading-relaxed text-zinc-200">
              {submittedMessage}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-flavor-gradient hover:bg-flavor-gradient-hover inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
              >
                Abrir WhatsApp
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B0B10] px-4 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copiar texto
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSubmittedMessage('')}
              className="mt-4 cursor-pointer text-xs font-medium text-zinc-400 underline underline-offset-4 hover:text-white"
            >
              Editar mis datos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
