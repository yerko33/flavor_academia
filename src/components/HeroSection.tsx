import { useEffect, useState } from 'react';
import { CalendarDays, Music, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_STATS, IMAGES, type HeroStat } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface HeroSectionProps {
  onOpenBooking: (presetOption?: string) => void;
}

function AnimatedCounterCard({ stat, index }: { stat: HeroStat; index: number }) {
  const [displayValue, setDisplayValue] = useState(stat.numericTarget);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(stat.numericTarget);
      return;
    }

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(stat.numericTarget * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [stat.numericTarget]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.18 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-[#13131C]/90 px-4 py-5 text-center backdrop-blur-sm"
    >
      <div
        className={`font-display text-3xl font-bold tabular-nums leading-none sm:text-4xl ${
          stat.accent ? 'text-flavor-gradient' : 'text-white'
        }`}
      >
        {displayValue}
        {stat.suffix}
      </div>
      <div className="text-xs font-medium text-zinc-300 sm:text-sm">{stat.label}</div>
    </motion.div>
  );
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [bgError, setBgError] = useState(false);
  const [cardImgError, setCardImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#0B0B10] pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Full-bleed Stagevoo hero background */}
      <div className="absolute inset-0 z-0">
        {!bgError ? (
          <motion.img
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            src={IMAGES.hero}
            alt="Pareja bailando Salsa y Bachata bajo iluminación magenta, púrpura y ámbar en Flavor Valdivia"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1f0c24] via-[#0B0B10] to-[#231208]">
            <Music className="h-24 w-24 text-white/10" aria-hidden="true" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B10]/95 via-[#0B0B10]/75 to-[#0B0B10]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B10] via-[#0B0B10]/20 to-[#0B0B10]/70"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:gap-12">
        {/* Stagevoo hero-wrapper: Left headline + Right spotlight card */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-3 text-xs font-semibold tracking-wider text-[#FF5E00] uppercase sm:text-sm">
              Academia y Compañía de Baile en Valdivia
            </p>

            <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white [text-wrap:balance] sm:text-6xl lg:text-[4.25rem]">
              Siente el ritmo. Aprende a bailar{' '}
              <span className="text-flavor-gradient">Salsa y Bachata</span> desde cero.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              No necesitas pareja ni experiencia previa. Súmate a la comunidad latina más prendida de
              Valdivia, haz amigos y disfruta de clases, ensayos y nuestros famosos sociales.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <RollingButton
                label="Agendar Clase de Prueba"
                onClick={() => onOpenBooking('Desde Cero — Salsa o Bachata')}
                variant="neon"
                size="lg"
              />
              <RollingButton
                label="Ver Horarios y Niveles"
                href="#horarios"
                variant="outline-gradient"
                size="lg"
                icon={<CalendarDays className="h-4 w-4 shrink-0 text-[#FF007F]" aria-hidden="true" />}
              />
            </div>
          </motion.div>

          {/* Stagevoo hero-right floating white spotlight card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm self-start rounded-2xl bg-white p-4 text-[#0B0B10] shadow-2xl shadow-black/50 lg:self-end"
          >
            <div className="px-1 pt-1 pb-3.5">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#0B0B10]">
                Tu primera clase
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                Elige tu ritmo, conoce a los profes y vive la experiencia sin presiones.
              </p>
            </div>

            <a
              href="#horarios"
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#13131C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
            >
              {!cardImgError ? (
                <img
                  src={IMAGES.salsaClass}
                  alt="Clase grupal de Salsa en estudio Flavor Valdivia"
                  referrerPolicy="no-referrer"
                  onError={() => setCardImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2b0f35] to-[#13131C]">
                  <Music className="h-10 w-10 text-white/25" aria-hidden="true" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white">
                <div>
                  <div className="text-[11px] font-medium tabular-nums text-zinc-300">
                    Lun a Jue · 19:00 – 21:30 hrs
                  </div>
                  <div className="font-display text-sm font-bold tracking-wide">
                    Explorar Horarios
                  </div>
                </div>
                <span className="bg-flavor-gradient inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </motion.div>
        </div>

        {/* Stagevoo bottom 4-column counter-grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {HERO_STATS.map((stat, idx) => (
            <AnimatedCounterCard key={stat.label} stat={stat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
