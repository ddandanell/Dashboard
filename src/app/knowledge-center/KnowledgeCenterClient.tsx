'use client';

import { useState } from 'react';
import { intelligenceEntries } from '@/lib/mock-data';
import type { IntelligenceEntry } from '@/lib/types';
import { IntelligenceRow } from '@/components/IntelligenceRow';
import { KnowledgeFilters } from '@/components/KnowledgeFilters';
import { Section } from '@/components/Section';
import { EmptyState } from '@/components/EmptyState';

export function KnowledgeCenterClient() {
  const [filtered, setFiltered] = useState<IntelligenceEntry[]>(intelligenceEntries);

  return (
    <div className="px-4 py-6 space-y-8 max-w-6xl mx-auto lg:px-8">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-lg font-semibold text-zinc-100">Knowledge Center</h1>
        <p className="text-xs text-zinc-500 mt-1 max-w-xl">
          External intelligence log. Every entry includes source, date, confidence status, missing
          information, and recommended next action. No entry is presented as confirmed unless
          verified from a connected source.
        </p>
      </div>

      <Section title="Intelligence Log">
        <div className="mb-4">
          <KnowledgeFilters entries={intelligenceEntries} onFilter={setFiltered} />
        </div>
        {filtered.length === 0 ? (
          <EmptyState
            title="No entries match your filters"
            description="Adjust the area, confidence, or search filters to find intelligence entries. New entries flow in from connected APIs, manual research, and agent scans."
            cta="Clear filters"
            ctaHref="/knowledge-center"
          />
        ) : (
          <div>
            {filtered.map((entry) => (
              <IntelligenceRow key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </Section>

      {filtered.length > 0 && (
        <p className="text-xs text-zinc-700 pb-4">
          Showing {filtered.length} of {intelligenceEntries.length} entries. New entries are added
          automatically from connected intelligence sources.
        </p>
      )}
    </div>
  );
}
