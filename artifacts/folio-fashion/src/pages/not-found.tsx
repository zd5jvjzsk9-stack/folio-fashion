import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="folio-shell py-[var(--folio-space-6)]" data-testid="section-not-found">
      <p className="folio-ui text-muted-foreground">404</p>
      <h1 className="folio-display mt-6 text-[length:var(--folio-text-xl)]">{t.notFound}</h1>
      <Link href="/" className="folio-link folio-ui mt-6 inline-flex min-h-[44px] items-center" data-testid="link-home">{t.backHome}</Link>
    </section>
  );
}
