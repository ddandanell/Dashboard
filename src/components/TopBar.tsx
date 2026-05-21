import { LayoutDashboard, User } from 'lucide-react';

export function TopBar() {
  return (
    <header className="sticky top-0 z-50 flex h-12 items-center justify-between border-b border-zinc-800 bg-zinc-950/95 backdrop-blur px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="h-4 w-4 text-zinc-400" aria-hidden />
        <span className="text-sm font-semibold text-zinc-100">Data Control Center</span>
        <span className="hidden sm:inline-flex items-center rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
          page-1-setup
        </span>
      </div>
      <button
        className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
        aria-label="User profile"
      >
        <User className="h-3.5 w-3.5" aria-hidden />
        <span className="hidden sm:inline">Admin</span>
      </button>
    </header>
  );
}
