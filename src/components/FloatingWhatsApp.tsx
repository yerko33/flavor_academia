import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Abrir reserva rápida por WhatsApp"
      className="bg-flavor-gradient hover:bg-flavor-gradient-hover fixed right-4 bottom-4 z-40 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FF007F]/30 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] sm:right-6 sm:bottom-6 sm:h-12 sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </button>
  );
}
