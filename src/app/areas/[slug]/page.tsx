import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectAreas, intelligenceEntries } from '@/lib/mock-data';
import { ConfidenceBadge } from '@/components/ConfidenceBadge';
import { IntelligenceRow } from '@/components/IntelligenceRow';
import { Section } from '@/components/Section';
import { EmptyState } from '@/components/EmptyState';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import type { ProjectArea } from '@/lib/types';

export function generateStaticParams() {
  return projectAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = projectAreas.find((a) => a.slug === slug);
  if (!area) return { title: 'Not Found' };
  return {
    title: `${area.name} — Data Control Center`,
    description: `Progress, confidence, missing info, and next actions for the ${area.name} project area.`,
  };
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
    <div
      className="h-2 w-full rounded-full bg-zinc-800"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Area progress: ${value}%`}
    >
      <div className={clsx('h-2 rounded-full transition-all', barColor)} style={{ width: `${value}%` }} />
    </div>
  );
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = projectAreas.find((a) => a.slug === slug);

  if (!area) {
    notFound();
  }

  const areaIntelligence = intelligenceEntries.filter((e) => e.affectedArea === area.slug);

  return (
    <div className="px-4 py-6 space-y-10 max-w-5xl mx-auto lg:px-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h1 className="text-lg font-semibold text-zinc-100">{area.name}</h1>
          <ConfidenceBadge status={area.confidence} size="md" />
        </div>
        <div className="flex items-center gap-4 mb-3">
          <span className="text-2xl font-semibold text-zinc-300 tabular-nums">{area.progress}%</span>
          <span className="text-xs text-zinc-500">complete</span>
        </div>
        <ProgressBar value={area.progress} confidence={area.confidence} />
      </div>

      {/* Current Signals */}
      <Section title="Current Signals">
        <div className="flex flex-col gap-2">
          {area.signals.map((signal, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-zinc-400">
              <span className="text-zinc-600 mt-0.5 flex-shrink-0">—</span>
              {signal}
            </div>
          ))}
        </div>
      </Section>

      {/* Missing Information */}
      <Section title="Missing Information">
        {area.missingInfo.length === 0 ? (
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            No missing information recorded for this area.
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {area.missingInfo.map((item) => (
              <li key={item.id} className="flex items-start gap-2">
                <AlertCircle
                  className={clsx(
                    'h-4 w-4 flex-shrink-0 mt-0.5',
                    item.priority === 'high' ? 'text-rose-400' : item.priority === 'medium' ? 'text-amber-400' : 'text-zinc-500',
                  )}
                  aria-label={`Priority: ${item.priority}`}
                />
                <div>
                  <span className="text-xs text-zinc-300">{item.description}</span>
                  <span
                    className={clsx(
                      'ml-2 text-[10px] font-mono uppercase',
                      item.priority === 'high' ? 'text-rose-400' : item.priority === 'medium' ? 'text-amber-400' : 'text-zinc-600',
                    )}
                  >
                    {item.priority}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* Recommended Next Action */}
      <Section title="Recommended Next Action">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-sm text-zinc-300 leading-relaxed">{area.nextAction}</p>
        </div>
      </Section>

      {/* Recent Intelligence */}
      <Section title="Recent Intelligence">
        {areaIntelligence.length === 0 ? (
          <EmptyState
            title="No intelligence entries for this area yet"
            description="Intelligence entries appear here when external research, API scans, or agent reports are logged with this area as the affected project area."
            cta="View all entries"
            ctaHref="/knowledge-center"
          />
        ) : (
          <div>
            {areaIntelligence.map((entry) => (
              <IntelligenceRow key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
