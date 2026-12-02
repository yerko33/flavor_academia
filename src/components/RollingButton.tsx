import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export type RollingButtonVariant = 'neon' | 'white' | 'dark' | 'outline-gradient';

interface RollingButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: RollingButtonVariant;
  className?: string;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
}

export function RollingButton({
  label,
  onClick,
  href,
  variant = 'neon',
  className = '',
  fullWidth = false,
  size = 'md',
  icon,
}: RollingButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-xs'
      : size === 'lg'
        ? 'px-6 py-3.5 text-sm sm:text-base'
        : 'px-5 py-3 text-xs sm:text-sm';

  if (variant === 'outline-gradient') {
    const inner = (
      <span
        className={`group relative inline-flex items-center justify-center rounded-full p-[1px] transition-transform duration-200 active:scale-[0.98] ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(255,0,127,0.85), rgba(138,43,226,0.65), rgba(255,94,0,0.65))',
        }}
      >
        <span
          className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B0B10]/90 font-semibold tracking-wide text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#13131C] whitespace-nowrap ${sizeClasses}`}
        >
          <span className="relative inline-flex overflow-hidden leading-tight">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
            >
              {label}
            </span>
          </span>
          {icon}
        </span>
      </span>
    );

    if (href) {
      return (
        <a
          href={href}
          className={`inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F] ${
            fullWidth ? 'w-full' : ''
          }`}
        >
          {inner}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F] ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        {inner}
      </button>
    );
  }

  const surfaceStyles: Record<Exclude<RollingButtonVariant, 'outline-gradient'>, string> = {
    neon: 'bg-flavor-gradient text-white shadow-lg shadow-[#FF007F]/20',
    white: 'bg-white text-[#0B0B10] hover:bg-zinc-100',
    dark: 'bg-[#191926] text-white border border-white/15 hover:border-[#FF007F]/60',
  };

  const content = (
    <span
      className={`group inline-flex items-center justify-between gap-3 rounded-full font-semibold tracking-wide transition-transform duration-200 active:scale-[0.98] whitespace-nowrap ${sizeClasses} ${
        surfaceStyles[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span className="relative inline-flex overflow-hidden leading-tight">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>

      <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden">
        {icon || (
          <>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
            />
            <ArrowUpRight
              aria-hidden="true"
              className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
            />
          </>
        )}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F] ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF007F] ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {content}
    </button>
  );
}
