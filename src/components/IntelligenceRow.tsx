import type { IntelligenceEntry } from '@/lib/types';
import { ConfidenceBadge } from './ConfidenceBadge';
import clsx from 'clsx';

interface IntelligenceRowProps {
  entry: IntelligenceEntry;
}

const relevanceColors = {
  high: 'text-rose-400',
  medium: 'text-amber-400',
  low: 'text-zinc-500',
};

export function IntelligenceRow({ entry }: IntelligenceRowProps) {
  return (
    <div className="border-b border-zinc-800 py-4 flex flex-col gap-2 sm:grid sm:grid-cols-[120px_1fr_auto] sm:gap-4 sm:items-start">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-mono text-zinc-500">{entry.date}</span>
        <span className="text-[11px] text-zinc-600">{entry.source}</span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-zinc-100">{entry.topic}</span>
          <span
            className={clsx('text-[10px] font-mono uppercase', relevanceColors[entry.relevance])}
            aria-label={`Relevance: ${entry.relevance}`}
          >
            {entry.relevance} relevance
          </span>
        </div>
        <ul className="space-y-0.5">
          {entry.facts.map((fact, i) => (
            <li key={i} className="text-xs text-zinc-400 before:content-['—'] before:mr-1.5 before:text-zinc-600">
              {fact}
            </li>
          ))}
        </ul>
        {entry.missingInfo.length > 0 && (
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono uppercase text-amber-500 tracking-wider">Missing info</span>
            <ul className="space-y-0.5">
              {entry.missingInfo.map((item, i) => (
                <li key={i} className="text-[11px] text-zinc-500">• {item}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-[11px] text-zinc-400 border-l-2 border-zinc-700 pl-2">
          Next: {entry.nextAction}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:flex-col sm:items-end">
        <ConfidenceBadge status={entry.confidence} />
        <span className="text-[10px] font-mono text-zinc-600 capitalize">{entry.status}</span>
      </div>
    </div>
  );
}
