'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Settings,
  Layers,
} from 'lucide-react';
import clsx from 'clsx';

const areas = [
  { slug: 'market-intelligence', name: 'Market Intelligence' },
  { slug: 'competitor-intelligence', name: 'Competitor Intelligence' },
  { slug: 'product-system', name: 'Product System' },
  { slug: 'pricing', name: 'Pricing' },
  { slug: 'sales-system', name: 'Sales System' },
  { slug: 'partner-network', name: 'Partner Network' },
  { slug: 'go-to-market', name: 'Go-To-Market' },
  { slug: 'operations', name: 'Operations' },
  { slug: 'automation', name: 'Automation' },
  { slug: 'execution-board', name: 'Execution Board' },
];

export function SideNav() {
  const pathname = usePathname();
  const [areasOpen, setAreasOpen] = useState(pathname.startsWith('/areas'));

  const navLink = (href: string, label: string, Icon: React.ElementType) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={clsx(
          'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors',
          active
            ? 'bg-zinc-800 text-zinc-100'
            : 'text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800/50',
        )}
        aria-current={active ? 'page' : undefined}
      >
        <Icon className="h-4 w-4 flex-shrink-0" aria-hidden />
        {label}
      </Link>
    );
  };

  return (
    <>
      {/* Desktop sidebar */}
      <nav
        className="hidden lg:flex flex-col w-56 flex-shrink-0 border-r border-zinc-800 bg-zinc-950 py-4 px-3 gap-1 overflow-y-auto"
        aria-label="Main navigation"
      >
        {navLink('/', 'Dashboard', LayoutDashboard)}
        {navLink('/knowledge-center', 'Knowledge Center', BookOpen)}

        <button
          onClick={() => setAreasOpen(!areasOpen)}
          className={clsx(
            'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors w-full text-left',
            pathname.startsWith('/areas')
              ? 'bg-zinc-800 text-zinc-100'
              : 'text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800/50',
          )}
          aria-expanded={areasOpen}
          aria-label="Toggle project areas"
        >
          <Layers className="h-4 w-4 flex-shrink-0" aria-hidden />
          <span className="flex-1">Project Areas</span>
          {areasOpen ? (
            <ChevronDown className="h-3 w-3" aria-hidden />
          ) : (
            <ChevronRight className="h-3 w-3" aria-hidden />
          )}
        </button>

        {areasOpen && (
          <div className="ml-4 flex flex-col gap-0.5 pl-2 border-l border-zinc-800">
            {areas.map((area) => {
              const active = pathname === `/areas/${area.slug}`;
              return (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className={clsx(
                    'rounded px-2 py-1.5 text-xs transition-colors',
                    active ? 'text-zinc-100 bg-zinc-800' : 'text-zinc-600 hover:text-zinc-300',
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {area.name}
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-zinc-800">
          <button
            disabled
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-zinc-700 cursor-not-allowed w-full"
            aria-label="Settings (disabled)"
            aria-disabled="true"
          >
            <Settings className="h-4 w-4 flex-shrink-0" aria-hidden />
            Settings
          </button>
        </div>
      </nav>

      {/* Mobile bottom bar */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-zinc-800 bg-zinc-950 px-2 py-2"
        aria-label="Mobile navigation"
      >
        <Link
          href="/"
          className={clsx(
            'flex flex-col items-center gap-1 px-3 py-1 rounded text-xs',
            pathname === '/' ? 'text-zinc-100' : 'text-zinc-600',
          )}
          aria-label="Dashboard"
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          <LayoutDashboard className="h-5 w-5" aria-hidden />
          <span>Dashboard</span>
        </Link>
        <Link
          href="/knowledge-center"
          className={clsx(
            'flex flex-col items-center gap-1 px-3 py-1 rounded text-xs',
            pathname === '/knowledge-center' ? 'text-zinc-100' : 'text-zinc-600',
          )}
          aria-label="Knowledge Center"
          aria-current={pathname === '/knowledge-center' ? 'page' : undefined}
        >
          <BookOpen className="h-5 w-5" aria-hidden />
          <span>Knowledge</span>
        </Link>
        <Link
          href="/areas"
          className={clsx(
            'flex flex-col items-center gap-1 px-3 py-1 rounded text-xs',
            pathname.startsWith('/areas') ? 'text-zinc-100' : 'text-zinc-600',
          )}
          aria-label="Project Areas"
          aria-current={pathname.startsWith('/areas') ? 'page' : undefined}
        >
          <Layers className="h-5 w-5" aria-hidden />
          <span>Areas</span>
        </Link>
      </nav>
    </>
  );
}
