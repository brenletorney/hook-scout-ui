'use client';

// app/components/AppSidebar.tsx

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Zap,
  LayoutDashboard,
  BookOpen,
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Research', href: '/research', icon: BookOpen },
  { label: 'Content Plan', href: '/content-plan', icon: Calendar },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'sidebar-transition relative flex h-screen flex-shrink-0 flex-col',
        'border-r border-white/[0.06] bg-[#0a0a0a]',
        collapsed ? 'w-[60px]' : 'w-[240px]'
      )}
    >
      {/* Brand */}
      <div
        className={cn(
          'flex h-14 items-center border-b border-white/[0.06]',
          collapsed ? 'justify-center px-0' : 'gap-2.5 px-4'
        )}
      >
        <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 shadow-lg shadow-pink-500/20">
          <Zap size={14} strokeWidth={2.5} className="text-white" />
        </div>
        {!collapsed && (
          <span className="truncate text-[13px] font-bold tracking-tight text-white">
            Creator Radar
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-0.5 p-2 pt-3">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className={cn(
                'group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-150',
                isActive
                  ? 'bg-pink-500/12 text-pink-400'
                  : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white',
                collapsed && 'justify-center px-0'
              )}
            >
              {/* Active indicator bar */}
              {isActive && (
                <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-r bg-pink-500" />
              )}
              <Icon
                size={16}
                strokeWidth={isActive ? 2.2 : 1.8}
                className={cn(
                  'flex-shrink-0 transition-colors duration-150',
                  isActive ? 'text-pink-400' : 'text-zinc-500 group-hover:text-zinc-300'
                )}
              />
              {!collapsed && <span className="truncate">{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-white/[0.06] p-2">
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={cn(
            'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium text-zinc-500',
            'transition-all duration-150 hover:bg-white/[0.05] hover:text-zinc-300',
            collapsed && 'justify-center px-0'
          )}
        >
          {collapsed ? (
            <ChevronRight size={15} strokeWidth={1.8} />
          ) : (
            <>
              <ChevronLeft size={15} strokeWidth={1.8} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
