'use client';

import { AdsProvider } from '@chirag127/oriz-ads';
import type { SiteFooterProps, SiteNav } from '@chirag127/oriz-layout';
import { OrizPageFrame } from '@chirag127/oriz-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface DesignShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly brandIcon: ReactNode;
  readonly children: ReactNode;
}

/** Client wrapper around the oriz-kit shell and inactive ads provider. */
export function DesignShell({ nav, footer, brandIcon, children }: DesignShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <AdsProvider enabled={false} client={undefined} consentRevision={1} routeClass="sensitive">
      <div className="oriz-shell min-w-0">
        <OrizPageFrame
          header={{ name: 'Oriz Design', homeHref: '/', brandIcon, search: false }}
          sidebar={{
            label: nav.label,
            items: [...(nav.items ?? []), ...(nav.bottomItems ?? [])].map((i) => ({
              label: i.title,
              href: i.href,
            })),
            groups: nav.groups?.map((g) => ({
              label: g.title,
              collapsible: true,
              open: g.defaultOpen,
              items: g.items.map((i) => ({ label: i.title, href: i.href })),
            })),
          }}
          currentPath={pathname}
          linkComponent={Link}
          footer={{
            name: footer.brandName ?? 'Oriz Design',
            blurb: footer.tagline ?? '',
            columns: footer.columns?.map((c) => ({
              title: c.title,
              items: c.items.map((i) => ({ label: i.title, href: i.href })),
            })),
            bottom: (
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                <span className="min-w-0 break-words">{footer.bottom}</span>
              </div>
            ),
          }}
        >
          {children}
        </OrizPageFrame>
      </div>
    </AdsProvider>
  );
}
