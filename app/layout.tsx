import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import MainContent from '@/components/MainContent';
import { SidebarProvider } from '@/context/SidebarContext';

export const metadata: Metadata = {
  title: 'VC Scout - Precision Intelligence for VCs',
  description: 'AI-powered VC sourcing and diligence platform. Discover companies, enrich profiles, and turn thesis into discovery.',
  keywords: ['VC', 'venture capital', 'sourcing', 'discovery', 'AI', 'intelligence'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-slate-50">
        <SidebarProvider>
          <Sidebar />
          <MainContent>{children}</MainContent>
        </SidebarProvider>
      </body>
    </html>
  );
}
