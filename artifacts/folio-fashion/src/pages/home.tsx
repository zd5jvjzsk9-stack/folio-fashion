import { hero } from '@/data/hero';
import { sortedBrands } from '@/data/brands';
import { EditorialImage } from '@/components/folio/editorial-image';
import { BrandSection } from '@/components/folio/brand-section';

export default function Home() {
  const list = sortedBrands();
  return (
    <>
      <section aria-label="Cover" className="hero-cover pt-[var(--folio-space-4)]" data-testid="section-hero">
        <h1 className="sr-only">FOLIO, a magazine and boutique for independent designers</h1>
        <div className="hero-stage">
          <EditorialImage desktop={hero.desktop} mobile={hero.mobile} alt={hero.alt} priority className="hero-art" testId="img-hero" />
        </div>
        <div className="folio-shell mt-3 flex justify-end">
          <p className="folio-ui w-full text-left text-muted-foreground md:text-right" data-testid="text-hero-caption">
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
