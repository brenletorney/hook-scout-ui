// app/(app)/layout.tsx
import type { Metadata } from 'next';
import AppSidebar from '@/app/components/AppSidebar';

export const metadata: Metadata = {
  title: {
    template: '%s | Creator Radar',
    default: 'Creator Radar',
  },
  description:
    'Discover top TikTok videos, get AI-powered analysis, and generate weekly content plans.',
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#0a0a0a]">
      <AppSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
