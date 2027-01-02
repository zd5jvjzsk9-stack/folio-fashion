import { useEffect, useId, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { LangToggle } from './lang-toggle';
import { useBag } from '@/lib/bag';

const NAV = [
  { key: 'home', href: '/' },
  { key: 'shop', href: '/shop' },
  { key: 'designers', href: '/designers' },
  { key: 'bag', href: '/bag' },
  { key: 'account', href: '/account' },
] as const;

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const count = useBag().entries.length;
  const [location] = useLocation();
  const menuId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => { setOpen(false); }, [location]);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus(); }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const onMenuKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const links = Array.from(e.currentTarget.querySelectorAll('a'));
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length]?.focus(); }
    if (e.key === 'Home') { e.preventDefault(); links[0]?.focus(); }
    if (e.key === 'End') { e.preventDefault(); links[links.length - 1]?.focus(); }
    if (e.key === 'Tab' && !e.shiftKey && i === links.length - 1) setOpen(false);
  };

  // The pinned overlay header ends up behind the page; bring it back for keyboard users.
  const revealOnFocus = (e: React.FocusEvent<HTMLElement>) => {
    if (overlay && window.scrollY > 0 && e.target.matches(':focus-visible')) window.scrollTo(0, 0);
  };

  return (
    <header onFocus={revealOnFocus} className={`folio-shell z-20 flex items-center justify-between py-3 ${overlay ? 'folio-header-overlay' : 'relative'}`} data-testid="header-site">
      <Link href="/" className="folio-header-ink folio-focus inline-flex min-h-[44px] items-center folio-display text-[1.75rem]" aria-label={t.homeLink} data-testid="link-wordmark">
        FOLIO
      </Link>
      <div ref={wrapRef} className="relative flex items-center">
        <Link href="/bag" aria-label={t.bagCount(count)} className={`folio-focus folio-ui inline-flex h-[44px] min-w-[44px] items-center justify-center gap-1.5 ${overlay ? 'folio-header-ink' : ''}`} data-testid="link-bag">
          <ShoppingBag aria-hidden="true" size={20} strokeWidth={1} />
          {count > 0 && <b className="font-normal" data-testid="text-bag-count">{count}</b>}
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((o) => !o)}
          className={`folio-focus group inline-flex h-[44px] w-[44px] flex-col items-center justify-center gap-[6px] ${overlay ? 'folio-header-ink' : ''}`}
          data-testid="button-menu"
        >
          <span className={`block h-px w-6 bg-foreground transition-transform duration-150 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`block h-px w-6 bg-foreground transition-transform duration-150 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
        <LangToggle className={overlay ? 'folio-header-ink' : ''} />
        <nav id={menuId} aria-label={t.primaryNav} hidden={!open} className="absolute right-0 top-full mt-1 w-56 border border-[color:var(--folio-border-color)] bg-popover">
          <ul onKeyDown={onMenuKey} className="py-1">
            {NAV.map((item, i) => {
              const current = item.href === '/' ? location === '/' : location.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    ref={i === 0 ? firstLinkRef : undefined}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="folio-ui flex min-h-[44px] items-center justify-between px-4 outline-none hover:bg-muted focus-visible:bg-muted focus-visible:underline aria-[current=page]:text-foreground text-foreground/75"
                    data-testid={`link-nav-${item.href.replace(/\//g, '') || 'home'}`}
                  >
                    {t.nav[item.key]}
                    {current && <span aria-hidden="true">&middot;</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
