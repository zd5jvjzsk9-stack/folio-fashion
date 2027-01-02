import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';

export function ComingSoon({ section }: { section: 'shop' | 'designers' | 'account' }) {
  const { t } = useI18n();
  return (
    <section className="folio-shell py-[var(--folio-space-6)]" data-testid="section-placeholder">
      <div className="folio-grid gap-y-6">
        <p className="folio-ui col-span-12 text-muted-foreground md:col-start-2 md:col-span-4">{t.comingSoon}</p>
        <h1 className="folio-display col-span-12 text-[length:var(--folio-text-xl)] md:col-start-4 md:col-span-9" data-testid="text-placeholder-title">{t.nav[section]}</h1>
        <p className="col-span-12 max-w-[42ch] text-[length:var(--folio-text-sm)] leading-relaxed md:col-start-7 md:col-span-5">{t.soonNotes[section]}</p>
        <p className="col-span-12 md:col-start-7 md:col-span-5">
          <Link href="/" className="folio-link folio-ui inline-flex min-h-[44px] items-center" data-testid="link-back-home">{t.backHome}</Link>
        </p>
      </div>
    </section>
  );
}
