import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_FRAMES } from '../data/academyData';

export function GalleryCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [paused, setPaused] = useState(false);

  const total = GALLERY_FRAMES.length;

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const getLoopDistance = (index: number) => {
    let distance = index - activeIndex;
    if (distance > total / 2) distance -= total;
    if (distance < -total / 2) distance += total;
    return distance;
  };

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section className="border-t border-white/10 bg-[#0E0E15] py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#FF007F] uppercase sm:text-sm">
            Desde la Pista
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Momentos de nuestra <span className="text-flavor-gradient">comunidad</span>
          </h2>
        </div>
      </div>

      {/* Stagevoo center-focused scaling carousel */}
      <div
        className="relative mt-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative mx-auto h-[370px] w-full max-w-7xl overflow-hidden sm:h-[430px]">
          {GALLERY_FRAMES.map((frame, index) => {
            const distance = getLoopDistance(index);
            const abs = Math.abs(distance);
            const isActive = distance === 0;

            const scale = abs === 0 ? 1.08 : abs === 1 ? 0.92 : 0.8;
            const yOffset = abs === 0 ? -10 : abs === 1 ? 0 : 12;
            const xOffset = distance * 290;
            const opacity = abs > 2 ? 0 : abs === 2 ? 0.35 : 1;
            const zIndex = isActive ? 20 : 10 - abs;

            return (
              <motion.button
                key={frame.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver foto: ${frame.caption}`}
                initial={false}
                animate={{
                  x: xOffset,
                  y: yOffset,
                  scale,
                  opacity,
                }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ zIndex }}
                className="absolute top-1/2 left-1/2 h-[300px] w-[240px] -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#13131C] text-left shadow-2xl sm:h-[340px] sm:w-[270px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
              >
                <GalleryImage src={frame.image} alt={frame.alt} />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                />
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 16,
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-4 bottom-4"
                >
                  <div className="text-xs font-medium text-[#FF5E00]">{frame.subtitle}</div>
                  <div className="font-display text-lg font-bold text-white">{frame.caption}</div>
                </motion.div>
              </motion.button>
            );
          })}
        </div>

        {/* Carousel dots & prev/next controls */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto anterior"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#13131C] text-zinc-200 transition-colors hover:border-[#FF007F] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Selector de galería">
            {GALLERY_FRAMES.map((frame, index) => (
              <button
                key={frame.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={frame.caption}
                onClick={() => setActiveIndex(index)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-flavor-gradient w-7'
                    : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente foto"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#13131C] text-zinc-200 transition-colors hover:border-[#FF007F] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#231029] to-[#13131C]">
        <Music className="h-10 w-10 text-white/20" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setError(true)}
      className="h-full w-full object-cover"
    />
  );
}
