import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface ContactFooterProps {
  onOpenBooking: (presetOption?: string) => void;
}

export function ContactFooter({ onOpenBooking }: ContactFooterProps) {
  return (
    <footer id="contacto" className="relative overflow-hidden border-t border-white/10 bg-[#0B0B10] pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12">
          {/* Brand & Location column */}
          <div className="lg:col-span-5">
            <a href="#inicio" className="font-display text-2xl font-bold tracking-tight text-white">
              FLAVOR <span className="text-flavor-gradient font-semibold">Valdivia</span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-300">
              Academia de baile y compañía de danza de Salsa y Bachata en Valdivia. Clases desde
              cero, intermedio, compañía y sociales abiertos.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-zinc-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF007F]" aria-hidden="true" />
                <span>Sector Centro · Valdivia, Región de Los Ríos, Chile</span>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-zinc-200 transition-colors hover:text-[#FF007F]"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#8A2BE2]" aria-hidden="true" />
                <span>Instagram {INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          {/* Right multi-column links + direct WhatsApp */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                Academia
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a href="#niveles" className="transition-colors hover:text-white">
                    Niveles y Clases
                  </a>
                </li>
                <li>
                  <a href="#horarios" className="transition-colors hover:text-white">
                    Horarios Semanales
                  </a>
                </li>
                <li>
                  <a href="#eventos" className="transition-colors hover:text-white">
                    Eventos y Sociales
                  </a>
                </li>
                <li>
                  <a href="#preguntas" className="transition-colors hover:text-white">
                    Preguntas Frecuentes
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                Ritmos
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Desde Cero — Salsa o Bachata')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Salsa Desde Cero
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Lunes 19:00 hrs · Bachata Desde Cero')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Bachata Desde Cero
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Nivel Intermedio — Salsa o Bachata')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Nivel Intermedio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Audición / Ensayos Compañía Valdivia Latin')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Compañía Valdivia Latin
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                Contacto Directo
              </h3>
              <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                Escríbenos para coordinar tu clase de prueba o reservar entradas a nuestros
                sociales.
              </p>
              <div className="mt-4">
                <RollingButton
                  label="WhatsApp Directo"
                  onClick={() => onOpenBooking()}
                  variant="neon"
                  size="sm"
                  icon={<MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Flavor Valdivia. Todos los derechos reservados.</p>
          <p>Salsa y Bachata · Valdivia, Región de Los Ríos</p>
        </div>
      </div>

      {/* Signature bottom display wordmark */}
      <div className="relative mt-4 overflow-hidden border-t border-white/5 pt-6 pb-8 select-none">
        <div className="mx-auto max-w-7xl px-4 text-center font-display text-[12vw] leading-[0.86] font-extrabold tracking-tight text-flavor-gradient uppercase sm:text-[10.5vw]">
          FLAVOR VALDIVIA
        </div>
      </div>
    </footer>
  );
}
