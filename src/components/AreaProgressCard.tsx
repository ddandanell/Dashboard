import type { ProjectArea } from '@/lib/types';
import Link from 'next/link';
import { AlertCircle, ChevronRight } from 'lucide-react';
import { ConfidenceBadge } from './ConfidenceBadge';
import clsx from 'clsx';

interface AreaProgressCardProps {
  area: ProjectArea;
}

function ProgressBar({ value, confidence }: { value: number; confidence: ProjectArea['confidence'] }) {
  const barColor = clsx(
    confidence === 'CONFIRMED' && 'bg-emerald-500',
    confidence === 'PARTIALLY_CONFIRMED' && 'bg-amber-500',
    confidence === 'UNVERIFIED' && 'bg-zinc-600',
    confidence === 'CONTRADICTED' && 'bg-rose-500',
    confidence === 'OUTDATED' && 'bg-orange-500',
  );
  return (
    <div className="h-1 w-full rounded-full bg-zinc-800" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`Progress: ${value}%`}>
      <div className={clsx('h-1 rounded-full transition-all', barColor)} style={{ width: `${value}%` }} />
    </div>
  );
}

export function AreaProgressCard({ area }: AreaProgressCardProps) {
  return (
    <Link
      href={`/areas/${area.slug}`}
      className="block rounded-lg border border-zinc-800 bg-zinc-900 p-4 hover:border-zinc-700 hover:bg-zinc-800/50 transition-colors group"
      aria-label={`View ${area.name} area detail`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors">
            {area.name}
          </span>
          <ConfidenceBadge status={area.confidence} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-zinc-300 tabular-nums">{area.progress}%</span>
          <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" aria-hidden />
        </div>
      </div>
      <ProgressBar value={area.progress} confidence={area.confidence} />
      <div className="mt-3 flex items-center justify-between">
        {area.missingInfoCount > 0 && (
          <div className="flex items-center gap-1.5 text-[11px] text-amber-400">
            <AlertCircle className="h-3 w-3" aria-hidden />
            <span>{area.missingInfoCount} missing info items</span>
          </div>
        )}
        {area.missingInfoCount === 0 && (
          <span className="text-[11px] text-emerald-500">No missing info</span>
        )}
      </div>
      <p className="mt-2 text-[11px] text-zinc-500 line-clamp-2">
        Next: {area.nextAction}
      </p>
    </Link>
  );
}
