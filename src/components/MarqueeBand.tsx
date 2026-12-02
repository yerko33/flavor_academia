import { Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/academyData';

export function MarqueeBand() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Ritmos y espacios de Flavor Valdivia"
      className="group-marquee bg-flavor-gradient relative overflow-hidden py-4 sm:py-5"
    >
      <div className="animate-marquee-x flex w-max items-center">
        {[0, 1].map((track) => (
          <div key={track} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
            {repeated.map((item, idx) => (
              <div key={`${track}-${idx}`} className="flex items-center gap-8 sm:gap-12">
                <span className="font-display text-xl font-bold tracking-tight text-white uppercase sm:text-2xl whitespace-nowrap">
                  {item}
                </span>
                <Sparkles className="h-5 w-5 shrink-0 text-white/85" aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
