import { Link } from 'wouter';
import { GarmentThumb } from '@/components/fitting/garment';
import { FITTING_ZONE, FittingHint, FittingMannequin } from '@/components/fitting/product-drag';
import { getBrand } from '@/data/brands';
import { mannequins } from '@/data/mannequins';
import { formatPrice } from '@/data/products';
import { useI18n } from '@/lib/i18n';
import { useBag } from '@/lib/bag';

/** The bag is a fitting room: the mannequin wears the items switched on in the list. */
export default function BagPage() {
  const { t, pick } = useI18n();
  const { entries, remove, setWorn, setSize } = useBag();
  const prices = entries.map((e) => e.product.price);
  const total = prices.some((p) => p === undefined) ? undefined : prices.reduce<number>((sum, p) => sum + (p ?? 0), 0);

  return (
    <section aria-labelledby="bag-title" className="folio-shell pt-[var(--folio-space-3)]" data-testid="section-bag">
      <div className="grid grid-cols-1 gap-x-[var(--folio-space-5)] gap-y-[var(--folio-space-4)] md:grid-cols-2">
        <div {...FITTING_ZONE} className="relative bg-muted md:sticky md:top-[var(--folio-space-2)] md:self-start">
          <FittingMannequin className="mx-auto h-[66svh] w-full pt-4 md:h-[calc(100svh-9.5rem)]" />
          <FittingHint className="pb-4 pt-2" />
          <fieldset className="absolute left-4 top-4">
            <legend className="folio-ui text-muted-foreground">{t.women}</legend>
            <div className="mt-2 flex flex-col gap-2">
              {mannequins.map((m) => (
                <label key={m.id} className="product-size folio-ui" title={m.available ? undefined : t.comingLater}>
                  <input type="radio" name="mannequin" className="sr-only" defaultChecked={m.available} disabled={!m.available} aria-label={t.mannequin(m.size, m.available)} />
                  {m.size}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div>
          <h1 id="bag-title" className="folio-display text-[length:var(--folio-text-xl)]">{t.bag}</h1>
          {entries.length === 0 ? (
            <div className="mt-[var(--folio-space-3)]" data-testid="text-bag-empty">
              <p className="text-[length:var(--folio-text-sm)] leading-relaxed">{t.bagEmpty}</p>
              <Link href="/" className="folio-link folio-ui mt-4 inline-flex min-h-[44px] items-center">{t.seeBrands}</Link>
            </div>
          ) : (
            <>
              <ul className="mt-[var(--folio-space-3)] border-b border-[color:var(--folio-hairline)]">
                {entries.map((e) => (
                  <li key={e.key} className="flex gap-4 border-t border-[color:var(--folio-hairline)] py-4" data-testid={`row-bag-${e.brandId}-${e.productId}`}>
                    <Link href={`/designers/${e.brandId}/${e.productId}`} className="folio-focus flex w-24 shrink-0 items-center justify-center self-stretch bg-muted p-2" aria-label={t.openProduct(pick(e.product.name))}>
                      <GarmentThumb product={e.product} className="h-24 w-full" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <h2 className="folio-ui">{pick(e.product.name)}</h2>
                      <p className="folio-ui mt-1 text-muted-foreground">{getBrand(e.brandId)?.name}</p>
                      <p className="folio-ui mt-1 text-muted-foreground">{formatPrice(e.product.price, t.priceTbc)}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4">
                        <label className="folio-ui flex items-center gap-2">
                          {t.size}
                          <select value={e.size} onChange={(ev) => setSize(e.key, ev.target.value)} className="folio-focus min-h-[44px] bg-transparent text-base" aria-label={t.sizeOf(pick(e.product.name))}>
                            {e.product.sizes.map((s) => <option key={s}>{s}</option>)}
                          </select>
                        </label>
                        <button type="button" aria-pressed={e.worn} onClick={() => setWorn(e.key, !e.worn)} className="folio-ui folio-link min-h-[44px]" data-testid="button-wear">
                          {e.worn ? t.takeOff : t.tryOn}
                        </button>
                        <button type="button" onClick={() => remove(e.key)} className="folio-ui folio-link min-h-[44px] text-muted-foreground" aria-label={t.removeProduct(pick(e.product.name))} data-testid="button-remove">{t.remove}</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="folio-ui flex justify-between py-5"><span>{t.total}</span><span data-testid="text-total">{formatPrice(total, t.priceTbc)}</span></p>
              <button type="button" disabled className="folio-ui min-h-[52px] w-full cursor-not-allowed bg-muted text-muted-foreground">{t.checkoutSoon}</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
