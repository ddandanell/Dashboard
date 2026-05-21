import type { DataSource } from '@/lib/types';
import { ExternalLink, RefreshCw, Settings } from 'lucide-react';
import { StatusDot } from './StatusDot';
import clsx from 'clsx';

interface SourceCardProps {
  source: DataSource;
}

const statusLabel: Record<DataSource['status'], string> = {
  connected: 'Connected',
  pending: 'Pending',
  error: 'Error',
  not_configured: 'Not Configured',
};

const actionLabel: Record<DataSource['status'], string> = {
  connected: 'View',
  pending: 'Check',
  error: 'Reconnect',
  not_configured: 'Configure',
};

const ActionIcon = ({ status }: { status: DataSource['status'] }) => {
  if (status === 'connected') return <ExternalLink className="h-3 w-3" aria-hidden />;
  if (status === 'error') return <RefreshCw className="h-3 w-3" aria-hidden />;
  return <Settings className="h-3 w-3" aria-hidden />;
};

export function SourceCard({ source }: SourceCardProps) {
  const formatted =
    source.lastSync
      ? new Date(source.lastSync).toLocaleDateString('en-AU', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'Never synced';

  return (
    <div
      className={clsx(
        'rounded-lg border p-4 flex flex-col gap-3 bg-zinc-900',
        source.status === 'connected' && 'border-zinc-800',
        source.status === 'pending' && 'border-amber-900',
        source.status === 'error' && 'border-rose-900',
        source.status === 'not_configured' && 'border-zinc-800 opacity-70',
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StatusDot status={source.status} />
          <span className="text-sm font-medium text-zinc-100">{source.name}</span>
        </div>
        <span
          className={clsx(
            'text-[10px] font-mono uppercase tracking-wider',
            source.status === 'connected' && 'text-emerald-400',
            source.status === 'pending' && 'text-amber-400',
            source.status === 'error' && 'text-rose-400',
            source.status === 'not_configured' && 'text-zinc-600',
          )}
        >
          {statusLabel[source.status]}
        </span>
      </div>
      <p className="text-xs text-zinc-500 leading-relaxed">{source.description}</p>
      <div className="flex items-center justify-between pt-1 border-t border-zinc-800">
        <span className="text-[11px] text-zinc-600">{formatted}</span>
        <button
          className="flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-zinc-100 transition-colors"
          aria-label={`${actionLabel[source.status]} ${source.name}`}
        >
          <ActionIcon status={source.status} />
          {actionLabel[source.status]}
        </button>
      </div>
    </div>
  );
}
