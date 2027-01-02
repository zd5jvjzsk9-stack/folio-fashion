import { useState } from 'react';
import { Link, useParams } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { useAddToBag, useDragHandle } from '@/components/fitting/product-drag';
import { getBrand } from '@/data/brands';
import { asset } from '@/data/hero';
import { formatPrice, getProduct } from '@/data/products';
import NotFound from '@/pages/not-found';

const EMPTY_FRAMES = 4;

/** Product detail: photo gallery beside the buying panel. Adding to the bag dresses the mannequin; there is no checkout yet. */
export default function ProductPage() {
  const { id = '', productId = '' } = useParams<{ id: string; productId: string }>();
  const [chosenSize, setSize] = useState<string>();
  const { t, pick } = useI18n();
  const dragHandle = useDragHandle();
  const addToBag = useAddToBag();
  const brand = getBrand(id);
  const product = getProduct(id, productId);
  if (!brand || !product) return <NotFound />;

  const size = chosenSize ?? product.sizes[0];
  const photos: (string | undefined)[] = product.images?.length ? product.images : Array(EMPTY_FRAMES).fill(undefined);
  const info = [
    { title: t.details, text: product.details },
    { title: t.fit, text: product.fit },
    { title: t.shipping, text: product.shipping },
  ];

  return (
    <article aria-labelledby="product-name" className="folio-shell pt-[var(--folio-space-3)]" data-testid="section-product">
      <div className="grid grid-cols-1 gap-x-[var(--folio-space-5)] gap-y-[var(--folio-space-3)] md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        {/* Phones swipe sideways; wider screens show a two-column grid. */}
        <ul className="product-gallery" tabIndex={0} aria-label={t.photos} data-testid="list-photos">
          {photos.map((src, i) => (
            <li key={src ?? i} {...dragHandle(brand.id, product, size)} className="fitting-handle folio-frame aspect-[3/4]">
              {src && <img src={asset(src)} alt={t.photo(pick(product.name), i + 1)} loading={i ? 'lazy' : 'eager'} draggable={false} />}
            </li>
          ))}
        </ul>

        <div className="md:sticky md:top-[var(--folio-space-4)] md:self-start">
          <Link href={`/designers/${brand.id}`} className="folio-link folio-ui inline-flex min-h-[44px] items-center" data-testid="link-brand">{brand.name}</Link>
          <h1 id="product-name" className="folio-display mt-2 text-[length:var(--folio-text-lg)]" data-testid="text-product-name">{pick(product.name)}</h1>
          <p className="folio-ui mt-4">{formatPrice(product.price, t.priceTbc)}</p>

          <fieldset className="mt-[var(--folio-space-4)]">
            <legend className="folio-ui text-muted-foreground">{t.size}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <label key={s} className="product-size folio-ui">
                  <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} className="sr-only" />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>

          <button type="button" onClick={() => addToBag({ brandId: brand.id, product, size })} className="folio-ui folio-focus mt-[var(--folio-space-3)] min-h-[52px] w-full bg-foreground text-background hover:opacity-85" data-testid="button-add">
            {t.addToBag}
          </button>

          <div className="mt-[var(--folio-space-4)] border-b border-[color:var(--folio-hairline)]">
            {info.map(({ title, text }) => (
              <details key={title} className="product-info border-t border-[color:var(--folio-hairline)]">
                <summary className="folio-ui folio-focus flex min-h-[52px] cursor-pointer items-center justify-between">{title}</summary>
                <p className="pb-5 text-[length:var(--folio-text-sm)] leading-relaxed text-muted-foreground">{text ? pick(text) : t.toBeAdded}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
