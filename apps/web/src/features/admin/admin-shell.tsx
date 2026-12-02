'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const links = [
  ['Dashboard', '/admin/dashboard'],
  ['Schools', '/admin/schools'],
  ['Map', '/admin/map'],
  ['Reviews', '/admin/reviews'],
  ['Teachers', '/admin/teachers'],
  ['Assessments', '/admin/assessments'],
  ['Content', '/admin/content'],
  ['Messages', '/admin/messages'],
  ['Reports', '/admin/reports'],
  ['Users', '/admin/users'],
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-cream-50 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center gap-2">
          <span
            aria-hidden
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-sm text-white"
          >
            ◆
          </span>
          <p className="font-heading text-xl font-semibold tracking-tight text-ink-900">Admin</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block lg:sticky lg:top-8 lg:self-start">
            <nav className="rounded-xl border border-border bg-white p-3 shadow-card">
              {links.map(([label, href]) => {
                const active = pathname?.includes(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      'block rounded-pill px-3.5 py-2 text-[13px] font-medium transition',
                      active
                        ? 'bg-green-700 text-white shadow-card'
                        : 'text-ink-600 hover:bg-cream-100/70 hover:text-ink-900',
                    )}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
          </aside>
          <main className="rounded-xl border border-border bg-white p-5 shadow-card md:p-7">
            {children}
          </main>
        </div>
        {/* Mobile nav — inline (Import Link already used above for SSR parity) */}
      </div>
    </div>
  );
}
