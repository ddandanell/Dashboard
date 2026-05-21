import { dataSources, kpis, projectAreas, nextActions } from '@/lib/mock-data';
import { SourceCard } from '@/components/SourceCard';
import { MetricCard } from '@/components/MetricCard';
import { AreaProgressCard } from '@/components/AreaProgressCard';
import { NextActionItem } from '@/components/NextActionItem';
import { Section } from '@/components/Section';
import { AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  const connectedCount = dataSources.filter((s) => s.status === 'connected').length;
  const totalSources = dataSources.length;

  const sortedAreas = [...projectAreas].sort((a, b) => {
    const confidenceOrder = {
      UNVERIFIED: 0,
      CONTRADICTED: 1,
      OUTDATED: 2,
      PARTIALLY_CONFIRMED: 3,
      CONFIRMED: 4,
    };
    const diff = confidenceOrder[a.confidence] - confidenceOrder[b.confidence];
    if (diff !== 0) return diff;
    return a.progress - b.progress;
  });

  const urgentAreas = projectAreas.filter(
    (a) => a.missingInfoCount > 0 && a.confidence !== 'CONFIRMED',
  );

  return (
    <div className="px-4 py-6 space-y-10 max-w-6xl mx-auto lg:px-8">
      {/* Hero strip */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-lg font-semibold text-zinc-100">Data Control Center</h1>
          <p className="text-xs text-zinc-500 mt-1">
            Last refresh: Not yet live — connect sources to enable auto-refresh
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-[10px] font-mono text-zinc-400">
            phase: page-1-setup
          </span>
          <div className="flex items-center gap-1.5">
            <span
              className={`h-2 w-2 rounded-full ${connectedCount > 0 ? 'bg-emerald-500' : 'bg-zinc-600'}`}
              aria-hidden
            />
            <span className="text-xs text-zinc-400">
              {connectedCount} of {totalSources} sources connected
            </span>
          </div>
        </div>
      </div>

      {/* Connected Sources */}
      <Section title="Connected Sources">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {dataSources.map((source) => (
            <SourceCard key={source.id} source={source} />
          ))}
        </div>
      </Section>

      {/* Top KPIs */}
      <Section title="Top KPIs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {kpis.map((kpi) => (
            <MetricCard key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </Section>

      {/* Project Areas Progress */}
      <Section title="Project Areas — Weakest First">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sortedAreas.map((area) => (
            <AreaProgressCard key={area.slug} area={area} />
          ))}
        </div>
      </Section>

      {/* Urgent Attention */}
      {urgentAreas.length > 0 && (
        <Section title="Urgent Attention">
          <div className="flex flex-col divide-y divide-zinc-800 rounded-lg border border-zinc-800 overflow-hidden">
            {urgentAreas.map((area) => (
              <div key={area.slug} className="flex items-start gap-3 bg-zinc-900 px-4 py-3">
                <AlertCircle className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-zinc-200">{area.name}</span>
                    <span className="text-[10px] font-mono text-amber-400">
                      {area.missingInfoCount} missing
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">
                    Next: {area.nextAction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* AI Next Actions */}
      <Section title="AI Recommended Next Actions">
        <div className="flex flex-col gap-3">
          {nextActions.map((action, i) => (
            <NextActionItem key={action.id} action={action} index={i} />
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 pt-6 pb-4">
        <p className="text-xs text-zinc-600 leading-relaxed">
          All metrics shown are{' '}
          <span className="text-zinc-500 font-semibold">UNVERIFIED</span> until live data sources
          are connected.{' '}
          <a
            href="/knowledge-center"
            className="text-zinc-500 underline underline-offset-2 hover:text-zinc-300 transition-colors"
          >
            View knowledge center
          </a>{' '}
          for source intelligence log.
        </p>
      </footer>
    </div>
  );
}
