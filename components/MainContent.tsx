'use client';

import { useSidebar } from '@/context/SidebarContext';

export default function MainContent({ children }: { children: React.ReactNode }) {
  const { isOpen } = useSidebar();

  return (
    <main
      className={`transition-all duration-300 min-h-screen p-8 ${
        isOpen ? 'ml-64' : 'ml-20'
      }`}
    >
      {children}
    </main>
  );
}
