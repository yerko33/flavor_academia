import { useState } from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { CLASS_SCHEDULES, type ScheduleFilter } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface ScheduleSectionProps {
  onReserveClass: (bookingOption: string) => void;
}

const FILTER_TABS: ScheduleFilter[] = ['Todos', 'Salsa', 'Bachata', 'Desde Cero'];

export function ScheduleSection({ onReserveClass }: ScheduleSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ScheduleFilter>('Todos');
  const [hoveredId, setHoveredId] = useState<string>(CLASS_SCHEDULES[0].id);

  const filteredClasses = CLASS_SCHEDULES.filter((item) =>
    item.filterTags.includes(activeFilter),
  );

  return (
    <section id="horarios" className="border-t border-white/10 bg-[#0B0B10] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#FF5E00] uppercase sm:text-sm">
              Horarios Semanales · Lun a Jue
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Grilla de <span className="text-flavor-gradient">clases</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Filtra por estilo o parte desde cero. Reserva tu cupo directo en el bloque que mejor
              se ajuste a tu semana.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar horarios por ritmo o nivel"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#13131C] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F] ${
                    isSelected
                      ? 'bg-flavor-gradient text-white shadow-sm'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stagevoo lineup-card-wrapper style interactive rows */}
        <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10">
          {filteredClasses.map((cls, idx) => {
            const isActive = hoveredId === cls.id;

            return (
              <motion.article
                key={cls.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(cls.id)}
                className={`group relative py-6 transition-colors duration-300 sm:py-7 ${
                  isActive ? 'border-b-[#FF007F]/40' : ''
                }`}
              >
                <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12">
                  {/* Left: Number + Style/Level + Focus */}
                  <div className="flex items-start gap-5 sm:gap-8 md:col-span-6">
                    <span
                      className={`font-display text-lg font-bold tabular-nums transition-colors duration-200 sm:text-xl ${
                        isActive ? 'text-[#FF007F]' : 'text-zinc-500'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-400">
                        <span className="font-semibold text-white">{cls.day}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cls.instructor}</span>
                      </div>

                      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                        {cls.style} · {cls.level}
                      </h3>

                      <p className="mt-1 text-sm text-zinc-300">{cls.focus}</p>
                    </div>
                  </div>

                  {/* Center: Stagevoo floating lineup preview thumbnail on desktop */}
                  <div className="hidden justify-center md:col-span-2 md:flex">
                    <div
                      className={`h-24 w-36 overflow-hidden rounded-xl border border-white/15 bg-[#13131C] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'scale-100 opacity-100'
                          : 'pointer-events-none scale-90 opacity-0'
                      }`}
                    >
                      <img
                        src={cls.image}
                        alt={`${cls.style} ${cls.level}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right: Time + Reserve button */}
                  <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:col-span-4 md:justify-end">
                    <div className="flex items-center gap-2 text-sm font-semibold tabular-nums text-zinc-200">
                      <Clock className="h-4 w-4 text-[#FF007F]" aria-hidden="true" />
                      <span>{cls.time}</span>
                    </div>

                    <RollingButton
                      label="Reservar cupo"
                      onClick={() => onReserveClass(cls.bookingOption)}
                      variant={isActive ? 'neon' : 'dark'}
                      size="sm"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
