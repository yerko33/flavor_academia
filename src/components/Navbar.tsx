import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RollingButton } from './RollingButton';

interface NavbarProps {
  onOpenBooking: (presetOption?: string) => void;
}

const NAV_LINKS = [
  { label: 'Horarios', href: '#horarios' },
  { label: 'Niveles', href: '#niveles' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Preguntas Frecuentes', href: '#preguntas' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0B0B10]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#0B0B10]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF007F]"
        >
          FLAVOR <span className="text-flavor-gradient font-semibold">Valdivia</span>
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-200 transition-colors duration-150 hover:text-white hover:underline hover:decoration-[#FF007F] hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF007F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:block">
            <RollingButton
              label="Clase de Prueba"
              onClick={() => onOpenBooking()}
              variant="neon"
              size="sm"
            />
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="bg-flavor-gradient sm:hidden inline-flex h-10 cursor-pointer items-center rounded-full px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
          >
            Clase de Prueba
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#13131C]/80 text-zinc-100 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#0B0B10]/98 px-4 py-4 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
