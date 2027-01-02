import type { ReactNode } from 'react';
import { useLocation } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { t } = useI18n();
  const isHome = location === '/';

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="folio-ui sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-popover focus:p-3">{t.skip}</a>
      <SiteHeader overlay={isHome} />
      <main id="main" className="flex-1">{children}</main>
      {/* On home the footer must also cover the pinned header. */}
      <div className={isHome ? 'cover-sheet' : undefined}>
        <SiteFooter />
      </div>
    </div>
  );
}
