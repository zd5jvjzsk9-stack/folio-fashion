import { Link, useParams } from 'wouter';
import { getBrand } from '@/data/brands';
import { useI18n } from '@/lib/i18n';
import { useDragHandle } from '@/components/fitting/product-drag';
import { asset } from '@/data/hero';
import { formatPrice, getProducts } from '@/data/products';
import NotFound from '@/pages/not-found';

/** A brand's shop page: its name and a grid of its products. */
export default function Designer() {
  const { id = '' } = useParams<{ id: string }>();
  const { t, pick } = useI18n();
  const dragHandle = useDragHandle();
  const brand = getBrand(id);
  if (!brand) return <NotFound />;

  const products = getProducts(brand.id);
  return (
    <section aria-labelledby="designer-name" className="folio-shell pt-[var(--folio-space-5)]" data-testid="section-designer">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-[var(--folio-space-4)]">
        <h1 id="designer-name" className="folio-display text-[length:var(--folio-text-xl)]" data-testid="text-designer-name">{brand.name}</h1>
        <p className="folio-ui text-muted-foreground"><span className="pointer-coarse:hidden">{t.dragHint}</span><span className="hidden pointer-coarse:inline">{t.holdHint}</span></p>
      </div>
      <ul className="grid grid-cols-2 gap-x-[var(--folio-grid-gap)] gap-y-[var(--folio-space-4)] md:grid-cols-3 lg:grid-cols-4" data-testid="grid-products">
        {products.map((p) => (
          <li key={p.id} data-testid={`card-product-${p.id}`}>
            <Link {...dragHandle(brand.id, p)} href={`/designers/${brand.id}/${p.id}`} className="fitting-handle folio-focus group block">
              <div className="folio-frame aspect-[3/4] transition-opacity group-hover:opacity-80">
                {p.images?.[0] && <img src={asset(p.images[0])} alt="" loading="lazy" draggable={false} />}
              </div>
              <h2 className="folio-ui mt-3">{pick(p.name)}</h2>
              <p className="folio-ui mt-1 text-muted-foreground">{formatPrice(p.price, t.priceTbc)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
