import { MessageCircle } from 'lucide-react';
import { IMAGES } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface CtaMarqueeSectionProps {
  onOpenBooking: (presetOption?: string) => void;
}

const LEFT_COL_IMAGES = [
  { src: IMAGES.salsaClass, alt: 'Clase de Salsa en estudio Flavor Valdivia' },
  { src: IMAGES.social, alt: 'Pista llena en Social Flavor' },
  { src: IMAGES.bachata, alt: 'Pareja bailando Bachata' },
  { src: IMAGES.company, alt: 'Presentación de la compañía Valdivia Latin' },
];

const RIGHT_COL_IMAGES = [
  { src: IMAGES.themed, alt: 'Fiesta temática de baile latino' },
  { src: IMAGES.hero, alt: 'Ensayo de Salsa y Bachata' },
  { src: IMAGES.social, alt: 'Noche social abierta en Valdivia' },
  { src: IMAGES.salsaClass, alt: 'Estudiantes aprendiendo desde cero' },
];

export function CtaMarqueeSection({ onOpenBooking }: CtaMarqueeSectionProps) {
  return (
    <section className="border-t border-white/10 bg-[#0B0B10] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="group-marquee relative grid min-h-[420px] grid-cols-1 items-center overflow-hidden rounded-3xl border border-white/10 bg-[#13131C] lg:grid-cols-12">
          {/* Left vertical scrolling image column (hidden on very small mobile, visible md+) */}
          <div
            aria-hidden="true"
            className="hidden h-[420px] gap-3 overflow-hidden px-3 opacity-55 lg:col-span-3 lg:grid lg:grid-cols-1"
          >
            <div className="animate-marquee-y-up flex flex-col gap-3">
              {[...LEFT_COL_IMAGES, ...LEFT_COL_IMAGES].map((img, i) => (
                <div key={i} className="aspect-[4/5] w-full shrink-0 overflow-hidden rounded-2xl">
                  <img
                    src={img.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Center CTA Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 py-14 text-center sm:px-10 lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#FF5E00] uppercase sm:text-sm">
              Clase de Prueba · Valdivia
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              ¡Ven a tomarte la <span className="text-flavor-gradient">pista!</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
              Agenda tu clase de prueba desde cero o pregúntanos por los próximos sociales y
              mensualidades. El primer paso es escribirnos.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <RollingButton
                label="Agendar Clase de Prueba"
                onClick={() => onOpenBooking('Desde Cero — Salsa o Bachata')}
                variant="neon"
                size="lg"
              />
              <RollingButton
                label="Próximos Eventos"
                href="#eventos"
                variant="outline-gradient"
                size="lg"
                icon={<MessageCircle className="h-4 w-4 shrink-0 text-[#FF007F]" aria-hidden="true" />}
              />
            </div>
          </div>

          {/* Right vertical counter-scrolling image column */}
          <div
            aria-hidden="true"
            className="hidden h-[420px] gap-3 overflow-hidden px-3 opacity-55 lg:col-span-3 lg:grid lg:grid-cols-1"
          >
            <div className="animate-marquee-y-down flex flex-col gap-3">
              {[...RIGHT_COL_IMAGES, ...RIGHT_COL_IMAGES].map((img, i) => (
                <div key={i} className="aspect-[4/5] w-full shrink-0 overflow-hidden rounded-2xl">
                  <img
                    src={img.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Top & Bottom subtle gradient fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#13131C]/80 via-transparent to-[#13131C]/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FF007F]/15 via-[#8A2BE2]/10 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
