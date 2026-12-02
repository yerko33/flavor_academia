import { useEffect, useRef, useState } from 'react';
import { Music } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES, WHY_FLAVOR_ROWS, type WhyFlavorItem } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface StoryAndWhySectionProps {
  onOpenBooking: (presetOption?: string) => void;
}

function WhyStepRow({
  row,
  isCentered,
  setRowRef,
}: {
  row: WhyFlavorItem;
  isCentered: boolean;
  setRowRef: (el: HTMLElement | null) => void;
}) {
  return (
    <motion.article
      ref={setRowRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`py-7 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:py-9 ${
        isCentered ? 'opacity-100' : 'opacity-30'
      }`}
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="flex items-baseline gap-5 sm:gap-10 md:col-span-8">
          <span
            className={`font-display text-xl font-bold tabular-nums transition-colors duration-300 sm:text-2xl ${
              isCentered ? 'text-flavor-gradient' : 'text-zinc-500'
            }`}
          >
            {row.number}
          </span>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {row.title}
            </h3>
            <p
              className={`mt-2 max-w-xl text-sm leading-relaxed transition-opacity duration-300 sm:text-base ${
                isCentered ? 'text-zinc-200 opacity-100' : 'text-zinc-400 opacity-60'
              }`}
            >
              {row.description}
            </p>
          </div>
        </div>

        <div className="flex md:col-span-4 md:justify-end">
          <div
            className={`h-44 w-full overflow-hidden rounded-2xl border bg-[#13131C] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-32 md:w-52 ${
              isCentered
                ? 'scale-100 border-[#FF007F]/60 opacity-100 shadow-lg shadow-[#FF007F]/15'
                : 'scale-90 border-white/10 opacity-0 md:pointer-events-none'
            }`}
          >
            <img
              src={row.image}
              alt={row.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function StoryAndWhySection({ onOpenBooking }: StoryAndWhySectionProps) {
  const [storyImgError, setStoryImgError] = useState(false);
  const [activeWhyIndex, setActiveWhyIndex] = useState(0);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;

    const updateCenteredRow = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      rowRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;
        const distance = Math.abs(rowCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveWhyIndex(closestIdx);
    };

    const handleScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCenteredRow);
    };

    updateCenteredRow();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  return (
    <>
      {/* Stagevoo Company Story Split Section */}
      <section className="bg-[#0B0B10] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-12 lg:grid-cols-2 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start gap-6"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FF007F] uppercase sm:text-sm">
                  Flavor Valdivia · Comunidad Latina
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-[1.06] tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                  Bailamos para conectar, disfrutar y{' '}
                  <span className="text-flavor-gradient">prender la pista.</span>
                </h2>
              </div>

              <RollingButton label="Conocer Niveles" href="#niveles" variant="dark" size="md" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#13131C]"
            >
              {!storyImgError ? (
                <img
                  src={IMAGES.social}
                  alt="Comunidad de Flavor Valdivia bailando en noche de social"
                  referrerPolicy="no-referrer"
                  onError={() => setStoryImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#231029] to-[#13131C]">
                  <Music className="h-12 w-12 text-white/15" aria-hidden="true" />
                </div>
              )}
            </motion.div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base lg:col-span-6">
              En Flavor Valdivia combinamos técnica clara con la calidez de los ritmos latinos. Da
              lo mismo si vienes solo/a, si nunca pisaste una pista o si buscas entrenar para
              escenario: aquí nadie se queda mirando desde la orilla.
            </p>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="rounded-2xl border border-white/10 bg-[#13131C] p-5">
                <div className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                  Lun – Jue
                </div>
                <div className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  Clases entre 19:00 y 21:30 hrs
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#13131C] p-5">
                <div className="font-display text-2xl font-bold text-flavor-gradient sm:text-3xl">
                  Sociales
                </div>
                <div className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  Pista abierta para toda la ciudad
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-centered spotlight steps: Por qué elegir Flavor */}
      <section className="border-t border-white/10 bg-[#0B0B10] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#FF5E00] uppercase sm:text-sm">
                Por qué elegir Flavor
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                Dos ritmos, <span className="text-flavor-gradient">una sola pista</span>
              </h2>
            </div>

            <RollingButton
              label="Agendar Clase de Prueba"
              onClick={() => onOpenBooking()}
              variant="white"
              size="md"
            />
          </div>

          <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10">
            {WHY_FLAVOR_ROWS.map((row, index) => (
              <WhyStepRow
                key={row.id}
                row={row}
                isCentered={index === activeWhyIndex}
                setRowRef={(el) => {
                  rowRefs.current[index] = el;
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
