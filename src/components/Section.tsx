import type { ReactNode } from 'react';

interface SectionProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({ title, action, children, className }: SectionProps) {
  return (
    <section className={className} aria-labelledby={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center justify-between mb-4">
        <h2
          id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}
          className="text-xs font-mono uppercase tracking-widest text-zinc-500"
        >
          {title}
        </h2>
        {action && <div className="text-xs text-zinc-500">{action}</div>}
      </div>
      {children}
    </section>
  );
}
