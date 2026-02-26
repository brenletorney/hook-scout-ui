// app/(auth)/layout.tsx

import type { Metadata } from 'next';
import { Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    template: '%s | Creator Radar',
    default: 'Creator Radar',
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 py-12">
      {/* Ambient glow blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-pink-600/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      {/* Logo */}
      <a href="/" className="relative z-10 mb-8 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-purple-600">
          <Zap size={18} strokeWidth={2.5} className="text-white" />
        </div>
        <span className="text-base font-bold tracking-tight text-white">
          Creator Radar
        </span>
      </a>

      {/* Auth card container */}
      <div className="relative z-10 w-full max-w-md">{children}</div>
    </div>
  );
}
