import type { Metadata } from 'next';
import './globals.css';
import { TopBar } from '@/components/TopBar';
import { SideNav } from '@/components/SideNav';

export const metadata: Metadata = {
  title: 'Data Control Center',
  description:
    'Business intelligence dashboard connecting marketing, sales, website, tracking, and AI recommendations into one control center.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark h-full">
      <body className="h-full flex flex-col bg-zinc-950 text-zinc-100 antialiased">
        <TopBar />
        <div className="flex flex-1 overflow-hidden">
          <SideNav />
          <main className="flex-1 overflow-y-auto pb-16 lg:pb-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
