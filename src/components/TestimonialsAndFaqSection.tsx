import { useState } from 'react';
import { ChevronDown, Music } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIAL_TABS } from '../data/academyData';

export function TestimonialsAndFaqSection() {
  const [activeTabId, setActiveTabId] = useState(TESTIMONIAL_TABS[0].id);
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});

  const activeTestimonial =
    TESTIMONIAL_TABS.find((tab) => tab.id === activeTabId) || TESTIMONIAL_TABS[0];

  return (
    <>
      {/* Stagevoo Tabbed Reviews Section */}
      <section className="border-t border-white/10 bg-[#0B0B10] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#FF5E00] uppercase sm:text-sm">
              Comunidad Flavor
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Quienes ya se sumaron a <span className="text-flavor-gradient">bailar</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left vertical tab menu */}
            <div
              role="tablist"
              aria-label="Testimonios de alumnos"
              className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {TESTIMONIAL_TABS.map((tab) => {
                const isActive = tab.id === activeTestimonial.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`shrink-0 cursor-pointer rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F] ${
                      isActive
                        ? 'border-[#FF007F]/50 bg-[#13131C] text-white'
                        : 'border-white/10 bg-transparent text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    <div className="font-display text-base font-bold">{tab.name}</div>
                    <div className="mt-0.5 text-xs text-zinc-400">{tab.role}</div>
                  </button>
                );
              })}
            </div>

            {/* Right active testimonial panel */}
            <div
              role="tabpanel"
              className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/10 bg-[#13131C] p-6 sm:p-8 md:grid-cols-12 lg:col-span-8"
            >
              <div className="flex flex-col justify-between gap-6 md:col-span-7">
                <p className="text-lg leading-relaxed font-medium text-white sm:text-xl">
                  “{activeTestimonial.quote}”
                </p>

                <div className="flex items-baseline gap-2 border-t border-white/10 pt-5">
                  <span className="font-display text-3xl font-bold tabular-nums text-white">
                    {activeTestimonial.score}
                  </span>
                  <span className="font-display text-lg font-semibold text-[#FF007F] tabular-nums">
                    / 5.0
                  </span>
                  <span className="ml-2 text-xs text-zinc-400">{activeTestimonial.role}</span>
                </div>
              </div>

              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#191926] md:col-span-5">
                {!imgErrorMap[activeTestimonial.id] ? (
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrorMap((prev) => ({ ...prev, [activeTestimonial.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Music className="h-10 w-10 text-white/20" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory Interactive FAQ Accordion */}
      <section id="preguntas" className="border-t border-white/10 bg-[#0B0B10] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#FF007F] uppercase sm:text-sm">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Resuelve tus dudas <span className="text-flavor-gradient">al tiro</span>
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#13131C]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-btn-${item.id}`;

              return (
                <div key={item.id} className="px-5 py-1 sm:px-8">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId((prev) => (prev === item.id ? '' : item.id))}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-white transition-colors hover:text-[#FF007F] sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FF007F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pr-6 text-sm leading-relaxed text-zinc-300 sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
