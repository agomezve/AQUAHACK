'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';

const titles: Record<string, string> = {
  '/': 'AI Chat Report',
  '/map': 'Contamination Map',
  '/resources': 'Educational Resources',
  '/authorities': 'Authorities Panel',
};

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-lg font-semibold sm:text-xl">{titles[pathname] ?? 'Dashboard'}</h1>
    </header>
  );
}
