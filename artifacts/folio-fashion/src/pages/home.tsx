import { hero } from '@/data/hero';
import { sortedBrands } from '@/data/brands';
import { EditorialImage } from '@/components/folio/editorial-image';
import { BrandSection } from '@/components/folio/brand-section';

export default function Home() {
  return (
    <>
      <section aria-label="Cover" className="hero-cover" data-testid="section-hero">
        <h1 className="sr-only">FOLIO, a magazine and boutique for independent designers</h1>
        <div className="hero-stage">
          <EditorialImage desktop={hero.desktop} mobile={hero.mobile} alt={hero.alt} priority className="hero-art" testId="img-hero" />
        </div>
      </section>
      <div className="cover-sheet" data-testid="section-sheet">
        {sortedBrands().map((b) => <BrandSection key={b.id} brand={b} />)}
      </div>
    </>
  );
}
