import { useState } from 'react';
import { ArrowUpRight, Flame, Music, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { DANCE_LEVELS, type DanceLevel } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface LevelsSectionProps {
  onSelectLevel: (bookingOption: string) => void;
}

function LevelIcon({ name }: { name: DanceLevel['iconName'] }) {
  switch (name) {
    case 'sparkles':
      return <Sparkles className="h-4 w-4 text-[#FF007F]" aria-hidden="true" />;
    case 'flame':
      return <Flame className="h-4 w-4 text-[#FF5E00]" aria-hidden="true" />;
    case 'trophy':
      return <Trophy className="h-4 w-4 text-[#8A2BE2]" aria-hidden="true" />;
  }
}

function LevelCard({
  level,
  idx,
  onSelectLevel,
}: {
  level: DanceLevel;
  idx: number;
  onSelectLevel: (bookingOption: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#13131C] p-4 transition-colors duration-200 hover:border-white/25 sm:p-5"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#191926]">
          {!imgError ? (
            <img
              src={level.image}
              alt={level.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#231029] to-[#13131C]">
              <Music className="h-10 w-10 text-white/15" aria-hidden="true" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          />

          <div className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0B10]/85 text-white backdrop-blur-sm transition-transform duration-200 group-hover:rotate-12">
            <ArrowUpRight className="h-4 w-4 text-[#FF007F]" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-5 px-1">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <LevelIcon name={level.iconName} />
              <span>{level.subtitle}</span>
            </span>
            <span className="font-display tabular-nums text-zinc-500">{level.index}</span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
            {level.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{level.description}</p>

          <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-zinc-300 sm:text-sm">
            {level.highlights.map((item) => (
              <li key={item} className="flex items-baseline gap-2">
                <span className="text-[#FF007F]" aria-hidden="true">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 px-1">
        <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
          <span>Frecuencia</span>
          <span className="font-semibold tabular-nums text-zinc-200">{level.meta}</span>
        </div>
        <RollingButton
          label="Probar este nivel"
          onClick={() => onSelectLevel(level.bookingOption)}
          variant="dark"
          size="md"
          fullWidth
        />
      </div>
    </motion.article>
  );
}

export function LevelsSection({ onSelectLevel }: LevelsSectionProps) {
  return (
    <section id="niveles" className="border-t border-white/10 bg-[#0B0B10] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#FF007F] uppercase sm:text-sm">
            Niveles y Clases
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Aprende a <span className="text-flavor-gradient">moverte</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Desde tus primeros pasos hasta coreografías de escenario con el elenco Valdivia Latin.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DANCE_LEVELS.map((level, idx) => (
            <LevelCard
              key={level.id}
              level={level}
              idx={idx}
              onSelectLevel={onSelectLevel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
