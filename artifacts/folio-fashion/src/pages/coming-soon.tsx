import { Link, useParams } from 'wouter';
import { getBrand } from '@/data/brands';

const COPY: Record<string, { title: string; note: string }> = {
  shop: { title: 'Shop', note: 'The boutique is not open yet. No products are listed and nothing can be purchased.' },
  designers: { title: 'Designers', note: 'The full designer index is being written.' },
  'styling-room': { title: 'Styling Room', note: 'A room for putting pieces together. Not built yet.' },
  account: { title: 'Account', note: 'Accounts do not exist yet. There is nothing to sign in to.' },
};

export function ComingSoon({ section }: { section: keyof typeof COPY }) {
  const c = COPY[section];
  return <Placeholder kicker="Coming soon" title={c.title} note={c.note} />;
}

export function DesignerPlaceholder() {
  const { id } = useParams<{ id: string }>();
  const brand = getBrand(id ?? '');
  return (
    <Placeholder
      kicker={brand ? `Coming soon / ${brand.origin}` : 'Designer not found'}
      title={brand?.name ?? 'Unknown designer'}
      note={brand ? 'This designer\u2019s page is in preparation: story, collection and pieces arrive with the first issue.' : 'We do not have a designer at this address.'}
    />
  );
}

function Placeholder({ kicker, title, note }: { kicker: string; title: string; note: string }) {
  return (
    <section className="folio-shell py-[var(--folio-space-6)]" data-testid="section-placeholder">
      <div className="folio-grid gap-y-6">
        <p className="folio-ui col-span-12 text-muted-foreground md:col-start-2 md:col-span-4">{kicker}</p>
        <h1 className="folio-display col-span-12 text-[length:var(--folio-text-xl)] md:col-start-4 md:col-span-9" data-testid="text-placeholder-title">{title}</h1>
        <p className="col-span-12 max-w-[42ch] text-[length:var(--folio-text-sm)] leading-relaxed md:col-start-7 md:col-span-5">{note}</p>
        <p className="col-span-12 md:col-start-7 md:col-span-5">
          <Link href="/" className="folio-link folio-ui inline-flex min-h-[44px] items-center" data-testid="link-back-home">Return to the cover</Link>
        </p>
      </div>
    </section>
  );
}
