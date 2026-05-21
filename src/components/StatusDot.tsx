import type { ConnectionStatus } from '@/lib/types';
import clsx from 'clsx';

interface StatusDotProps {
  status: ConnectionStatus;
}

const statusColors: Record<ConnectionStatus, string> = {
  connected: 'bg-emerald-500',
  pending: 'bg-amber-500',
  error: 'bg-rose-500',
  not_configured: 'bg-zinc-600',
};

export function StatusDot({ status }: StatusDotProps) {
  return (
    <span
      className={clsx('inline-block h-2 w-2 rounded-full flex-shrink-0', statusColors[status])}
      aria-label={`Status: ${status}`}
    />
  );
}
