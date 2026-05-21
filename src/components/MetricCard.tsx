import type { KPI } from '@/lib/types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ConfidenceBadge } from './ConfidenceBadge';

interface MetricCardProps {
  kpi: KPI;
}

export function MetricCard({ kpi }: MetricCardProps) {
  const isPositive = kpi.delta > 0;
  const isNegative = kpi.delta < 0;
  const isNeutral = kpi.delta === 0;

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500 uppercase tracking-wider font-medium">
          {kpi.label}
        </span>
        <ConfidenceBadge status={kpi.confidence} />
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold text-zinc-100 tabular-nums">{kpi.value}</span>
        <div
          className={`flex items-center gap-1 text-xs font-medium ${
            isPositive ? 'text-emerald-400' : isNegative ? 'text-rose-400' : 'text-zinc-500'
          }`}
          aria-label={`Trend: ${kpi.deltaLabel}`}
        >
          {isPositive && <TrendingUp className="h-3 w-3" aria-hidden />}
          {isNegative && <TrendingDown className="h-3 w-3" aria-hidden />}
          {isNeutral && <Minus className="h-3 w-3" aria-hidden />}
          <span>{kpi.deltaLabel}</span>
        </div>
      </div>
      <span className="text-[11px] text-zinc-600">Source: {kpi.source}</span>
    </div>
  );
}
