import { Boxes } from 'lucide-react';
import { cn } from '@/lib/cn';

export function Logo({
  className,
  markClassName,
  variant = 'default',
}: {
  className?: string;
  markClassName?: string;
  variant?: 'default' | 'light';
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'flex h-7 w-7 items-center justify-center rounded-lg shadow-sm',
          variant === 'light' ? 'bg-white text-slate-950' : 'bg-slate-900 text-white',
          markClassName,
        )}
      >
        <Boxes className="h-4 w-4" />
      </span>
      <span
        className={cn(
          'text-[15px] font-bold tracking-tight',
          variant === 'light' ? 'text-white' : 'text-slate-900',
        )}
      >
        UML<span className={variant === 'light' ? 'text-indigo-400' : 'text-indigo-500'}>Forge</span>
      </span>
    </span>
  );
}
