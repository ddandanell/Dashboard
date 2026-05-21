'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import type { ConfidenceStatus, IntelligenceEntry } from '@/lib/types';

const AREA_OPTIONS = [
  { value: '', label: 'All Areas' },
  { value: 'market-intelligence', label: 'Market Intelligence' },
  { value: 'competitor-intelligence', label: 'Competitor Intelligence' },
  { value: 'product-system', label: 'Product System' },
  { value: 'pricing', label: 'Pricing' },
  { value: 'sales-system', label: 'Sales System' },
  { value: 'partner-network', label: 'Partner Network' },
  { value: 'go-to-market', label: 'Go-To-Market' },
  { value: 'operations', label: 'Operations' },
  { value: 'automation', label: 'Automation' },
  { value: 'execution-board', label: 'Execution Board' },
];

const CONFIDENCE_OPTIONS: { value: ConfidenceStatus | ''; label: string }[] = [
  { value: '', label: 'All Confidence' },
  { value: 'CONFIRMED', label: 'Confirmed' },
  { value: 'PARTIALLY_CONFIRMED', label: 'Partially Confirmed' },
  { value: 'UNVERIFIED', label: 'Unverified' },
  { value: 'CONTRADICTED', label: 'Contradicted' },
  { value: 'OUTDATED', label: 'Outdated' },
];

interface KnowledgeFiltersProps {
  entries: IntelligenceEntry[];
  onFilter: (filtered: IntelligenceEntry[]) => void;
}

export function KnowledgeFilters({ entries, onFilter }: KnowledgeFiltersProps) {
  const [area, setArea] = useState('');
  const [confidence, setConfidence] = useState<ConfidenceStatus | ''>('');
  const [search, setSearch] = useState('');

  const applyFilters = (
    newArea: string,
    newConfidence: ConfidenceStatus | '',
    newSearch: string,
  ) => {
    let result = entries;
    if (newArea) result = result.filter((e) => e.affectedArea === newArea);
    if (newConfidence) result = result.filter((e) => e.confidence === newConfidence);
    if (newSearch) {
      const q = newSearch.toLowerCase();
      result = result.filter(
        (e) =>
          e.topic.toLowerCase().includes(q) ||
          e.source.toLowerCase().includes(q) ||
          e.facts.some((f) => f.toLowerCase().includes(q)),
      );
    }
    onFilter(result);
  };

  const handleArea = (v: string) => {
    setArea(v);
    applyFilters(v, confidence, search);
  };
  const handleConfidence = (v: ConfidenceStatus | '') => {
    setConfidence(v);
    applyFilters(area, v, search);
  };
  const handleSearch = (v: string) => {
    setSearch(v);
    applyFilters(area, confidence, v);
  };

  const selectClass =
    'rounded border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-zinc-600 w-full sm:w-auto';

  return (
    <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
      <select
        value={area}
        onChange={(e) => handleArea(e.target.value)}
        className={selectClass}
        aria-label="Filter by area"
      >
        {AREA_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <select
        value={confidence}
        onChange={(e) => handleConfidence(e.target.value as ConfidenceStatus | '')}
        className={selectClass}
        aria-label="Filter by confidence"
      >
        {CONFIDENCE_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <div className="relative flex-1 min-w-0 sm:min-w-[180px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600" aria-hidden />
        <input
          type="search"
          placeholder="Search entries..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full rounded border border-zinc-800 bg-zinc-900 pl-8 pr-3 py-2 text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
          aria-label="Search intelligence entries"
        />
      </div>
    </div>
  );
}
