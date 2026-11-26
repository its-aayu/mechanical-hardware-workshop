import { Link } from 'react-router-dom';
import { Cog } from 'lucide-react';
import { cn } from '@/utils/cn';

type LogoProps = {
  className?: string;
  variant?: 'dark' | 'light';
};

export function Logo({
  className,
  variant = 'dark',
}: LogoProps) {
  const textColor =
    variant === 'light' ? 'text-white' : 'text-ink';

  return (
    <Link
      to="/"
      className={cn(
        'flex items-center gap-2.5',
        className,
      )}
      aria-label="Mechanical Hardware Workshop home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary text-white">
        <Cog className="h-6 w-6" />
      </span>

      <span
        className={cn(
          'flex flex-col leading-tight',
          textColor,
        )}
      >
        <span className="text-sm font-extrabold tracking-tight sm:text-base">
          MECHANICAL
        </span>

        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70">
          Hardware Workshop
        </span>
      </span>
    </Link>
  );
}