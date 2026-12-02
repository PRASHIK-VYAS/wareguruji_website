'use client';

import { Link } from '@/lib/i18n/routing';
import { usePathname } from 'next/navigation';
import { GlassPanel } from '@/components/ui/glass-panel';
import { cn } from '@/lib/utils';

export type PortalLink = { label: string; href: string };

export function PortalShell({
  title,
  links,
  children,
}: {
  title: string;
  links: PortalLink[];
  children: React.ReactNode;
}) {
  const pathname = usePathname() || '';
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 md:px-8">
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <GlassPanel variant="light" className="p-4">
            <p className="mb-3 flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-ink-900">
              <span aria-hidden className="h-px w-4 bg-ink-600/40" />
              {title}
            </p>
            <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:gap-1">
              {links.map((l) => {
                const active = pathname.includes(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      'whitespace-nowrap rounded-pill px-3.5 py-2 text-[13px] font-medium transition',
                      active
                        ? 'bg-green-700 text-white shadow-card'
                        : 'text-ink-600 hover:bg-cream-100/70 hover:text-ink-900',
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
          </GlassPanel>
        </aside>
        <GlassPanel variant="light" className="min-h-[50vh] p-5 md:p-7">
          {children}
        </GlassPanel>
      </div>
    </div>
  );
}

export const schoolPortalLinks: PortalLink[] = [
  { label: 'Dashboard', href: '/school/dashboard' },
  { label: 'Journey', href: '/school/journey' },
  { label: 'Assessment', href: '/school/assessment' },
  { label: 'Resources', href: '/school/resources' },
  { label: 'ERP · LMS', href: '/school/erp-lms' },
  { label: 'CSR', href: '/school/csr' },
];

export const companyPortalLinks: PortalLink[] = [
  { label: 'Profile', href: '/company/profile' },
  { label: 'Find schools', href: '/company/find-schools' },
  { label: 'Projects', href: '/company/projects' },
  { label: 'Reports', href: '/company/reports' },
];
