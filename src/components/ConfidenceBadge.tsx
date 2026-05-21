import type { ConfidenceStatus } from '@/lib/types';
import clsx from 'clsx';

interface ConfidenceBadgeProps {
  status: ConfidenceStatus;
  size?: 'sm' | 'md';
}

const styles: Record<ConfidenceStatus, string> = {
  CONFIRMED: 'bg-emerald-950 text-emerald-400 border-emerald-800',
  PARTIALLY_CONFIRMED: 'bg-amber-950 text-amber-400 border-amber-800',
  UNVERIFIED: 'bg-zinc-900 text-zinc-400 border-zinc-700',
  CONTRADICTED: 'bg-rose-950 text-rose-400 border-rose-800',
  OUTDATED: 'bg-orange-950 text-orange-400 border-orange-800',
};

const labels: Record<ConfidenceStatus, string> = {
  CONFIRMED: 'CONFIRMED',
  PARTIALLY_CONFIRMED: 'PARTIAL',
  UNVERIFIED: 'UNVERIFIED',
  CONTRADICTED: 'CONTRADICTED',
  OUTDATED: 'OUTDATED',
};

export function ConfidenceBadge({ status, size = 'sm' }: ConfidenceBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded border font-mono font-semibold tracking-wider uppercase',
        styles[status],
        size === 'sm' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-xs',
      )}
      aria-label={`Confidence: ${status}`}
    >
      {labels[status]}
    </span>
  );
}
