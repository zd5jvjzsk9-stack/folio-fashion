import { Link, useParams } from 'wouter';
import { getBrand } from '@/data/brands';
import { asset } from '@/data/hero';
import { formatPrice, getProducts } from '@/data/products';
import NotFound from '@/pages/not-found';

/** A brand's shop page: its name and a grid of its products. */
export default function Designer() {
  const { id = '' } = useParams<{ id: string }>();
  const brand = getBrand(id);
  if (!brand) return <NotFound />;

  const products = getProducts(brand.id);
  return (
    <section aria-labelledby="designer-name" className="folio-shell pt-[var(--folio-space-5)]" data-testid="section-designer">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-[var(--folio-space-4)]">
        <h1 id="designer-name" className="folio-display text-[length:var(--folio-text-xl)]" data-testid="text-designer-name">{brand.name}</h1>
        <p className="folio-ui text-muted-foreground">{products.length} items</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-[var(--folio-grid-gap)] gap-y-[var(--folio-space-4)] md:grid-cols-3 lg:grid-cols-4" data-testid="grid-products">
        {products.map((p) => (
          <li key={p.id} data-testid={`card-product-${p.id}`}>
            <Link href={`/designers/${brand.id}/${p.id}`} className="folio-focus group block">
              <div className="folio-frame aspect-[3/4] transition-opacity group-hover:opacity-80">
                {p.images?.[0] && <img src={asset(p.images[0])} alt="" loading="lazy" />}
              </div>
              <h2 className="folio-ui mt-3">{p.name}</h2>
              <p className="folio-ui mt-1 text-muted-foreground">{formatPrice(p.price)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
