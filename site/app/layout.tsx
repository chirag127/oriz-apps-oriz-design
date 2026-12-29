import { adsInitScript } from '@chirag127/oriz-ads';
import { themeInitScript } from '@chirag127/oriz-browser';
import { buildMetadata } from '@chirag127/oriz-seo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/shell/SiteShell';
import { SITE } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = buildMetadata({ site: SITE });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#111820' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: small inline theme init from @chirag127/oriz-browser */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: hides ad slots before paint when ads are off */}
        <script dangerouslySetInnerHTML={{ __html: adsInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
