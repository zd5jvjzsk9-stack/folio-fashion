import { hero } from '@/data/hero';
import { sortedBrands } from '@/data/brands';
import { EditorialImage } from '@/components/folio/editorial-image';
import { BrandSection } from '@/components/folio/brand-section';

export default function Home() {
  const list = sortedBrands();
  return (
    <>
      <section aria-label="Cover" className="folio-shell pt-[var(--folio-space-4)]" data-testid="section-hero">
        <h1 className="sr-only">FOLIO, a magazine and boutique for independent designers</h1>
        <div className="folio-grid">
          <div className="col-span-12 md:col-start-3 md:col-span-7 lg:col-start-4 lg:col-span-6">
            <EditorialImage desktop={hero.desktop} mobile={hero.mobile} alt={hero.alt} priority className="hero-art" testId="img-hero" />
          </div>
          <p className="folio-ui col-span-12 mt-3 text-muted-foreground md:col-start-10 md:col-span-3 md:row-start-1 md:mt-0 md:self-end" data-testid="text-hero-caption">
            {hero.caption}
          </p>
        </div>
      </section>
      <div className="folio-shell pt-[var(--folio-space-6)]">
        <p className="folio-ui text-muted-foreground">Issue 00 &mdash; {list.length} designers</p>
      </div>
      {list.map((b, i) => <BrandSection key={b.id} brand={b} index={i} />)}
    </>
  );
}
