'use client';

import type { NextAction } from '@/lib/types';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { ConfidenceBadge } from './ConfidenceBadge';

interface NextActionItemProps {
  action: NextAction;
  index: number;
}

export function NextActionItem({ action, index }: NextActionItemProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-mono text-zinc-400">
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-zinc-100">{action.label}</span>
            <div className="flex items-center gap-2">
              <ConfidenceBadge status={action.confidence} />
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-zinc-600 hover:text-zinc-400 transition-colors"
                aria-expanded={expanded}
                aria-label={expanded ? 'Collapse reasoning' : 'Expand reasoning'}
              >
                {expanded ? (
                  <ChevronUp className="h-4 w-4" aria-hidden />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden />
                )}
              </button>
            </div>
          </div>
          <span className="text-[11px] text-zinc-600 mt-1">Area: {action.sourceArea}</span>
          {expanded && (
            <p className="mt-3 text-xs text-zinc-400 leading-relaxed border-l-2 border-zinc-700 pl-3">
              {action.reasoning}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
