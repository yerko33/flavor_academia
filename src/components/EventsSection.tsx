import { useState } from 'react';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { motion } from 'motion/react';
import { ACADEMY_EVENTS, type AcademyEvent } from '../data/academyData';
import { RollingButton } from './RollingButton';

interface EventsSectionProps {
  onBookEvent: (bookingOption: string) => void;
}

function EventCard({
  event,
  index,
  onBookEvent,
}: {
  event: AcademyEvent;
  index: number;
  onBookEvent: (bookingOption: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#13131C] p-4 transition-colors duration-200 hover:border-white/25 sm:p-5"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#191926]">
          {!imgError ? (
            <img
              src={event.image}
              alt={event.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231029] via-[#13131C] to-[#261209] p-6 text-center">
              <Ticket className="h-8 w-8 text-[#FF007F]" aria-hidden="true" />
              <span className="mt-2 font-display text-base font-bold text-white">{event.title}</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#13131C]/80 via-transparent to-transparent"
          />
        </div>

        <div className="mt-5 px-1">
          <p className="text-xs font-semibold tracking-wide text-[#FF5E00] uppercase">
            {event.category}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
            {event.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{event.description}</p>
        </div>
      </div>

      <div className="mt-6 px-1">
        <div className="mb-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-zinc-300">
          <div className="flex items-center gap-2 tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#FF007F]" aria-hidden="true" />
            <span>
              {event.date} · {event.time}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8A2BE2]" aria-hidden="true" />
            <span>{event.venue}</span>
          </div>
        </div>

        <RollingButton
          label="Quiero mi entrada"
          onClick={() => onBookEvent(event.bookingOption)}
          variant="neon"
          size="md"
          fullWidth
        />
      </div>
    </motion.article>
  );
}

export function EventsSection({ onBookEvent }: EventsSectionProps) {
  return (
    <section id="eventos" className="border-t border-white/10 bg-[#0B0B10] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#8A2BE2] uppercase sm:text-sm">
            Próximos Eventos y Sociales
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Lo próximo en <span className="text-flavor-gradient">escena</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Para que no se pierda en el feed: sociales abiertos, estrenos de la compañía y fiestas
            temáticas en Valdivia.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACADEMY_EVENTS.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} onBookEvent={onBookEvent} />
          ))}
        </div>
      </div>
    </section>
  );
}
