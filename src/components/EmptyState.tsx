import { Database } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  cta?: string;
  ctaHref?: string;
}

export function EmptyState({ title, description, cta, ctaHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <Database className="h-10 w-10 text-zinc-700 mb-4" aria-hidden />
      <h3 className="text-sm font-medium text-zinc-400 mb-2">{title}</h3>
      <p className="text-xs text-zinc-600 max-w-sm leading-relaxed mb-4">{description}</p>
      {cta && ctaHref && (
        <a
          href={ctaHref}
          className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-colors"
          aria-label={cta}
        >
          {cta}
        </a>
      )}
    </div>
  );
}
