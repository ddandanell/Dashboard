import type { Metadata } from 'next';
import { projectAreas } from '@/lib/mock-data';
import { AreaProgressCard } from '@/components/AreaProgressCard';
import { Section } from '@/components/Section';

export const metadata: Metadata = {
  title: 'Project Areas — Data Control Center',
  description: 'All 10 project areas with progress, confidence, and next actions.',
};

export default function AreasPage() {
  return (
    <div className="px-4 py-6 space-y-8 max-w-6xl mx-auto lg:px-8">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-lg font-semibold text-zinc-100">Project Areas</h1>
        <p className="text-xs text-zinc-500 mt-1">
          All 10 project areas. Click any area to view signals, missing info, and recommended next
          action.
        </p>
      </div>
      <Section title="All Areas">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {projectAreas.map((area) => (
            <AreaProgressCard key={area.slug} area={area} />
          ))}
        </div>
      </Section>
    </div>
  );
}
