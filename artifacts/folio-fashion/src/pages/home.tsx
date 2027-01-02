import { type FocusEvent, useRef } from 'react';
import { hero } from '@/data/hero';
import { sortedBrands } from '@/data/brands';
import { EditorialImage } from '@/components/folio/editorial-image';
import { useCoverSnap } from '@/hooks/use-cover-snap';
import { BrandSection } from '@/components/folio/brand-section';

export default function Home() {
  const coverRef = useRef<HTMLElement>(null);
  useCoverSnap(coverRef);
  // The pinned cover can be behind the page; bring it back for keyboard users.
  const revealOnFocus = (e: FocusEvent<HTMLElement>) => {
    if (window.scrollY > 0 && e.target.matches(':focus-visible')) window.scrollTo(0, 0);
  };
  return (
    <>
      <section ref={coverRef} onFocus={revealOnFocus} aria-label="Cover" className="hero-cover" data-testid="section-hero">
        <h1 className="sr-only">FOLIO, a magazine and boutique for independent designers</h1>
        <div className="hero-stage">
          <EditorialImage desktop={hero.desktop} mobile={hero.mobile} alt={hero.alt} href={hero.destination} priority className="hero-art" testId="img-hero" />
        </div>
      </section>
      <div className="cover-sheet" data-testid="section-sheet">
        {sortedBrands().map((b) => <BrandSection key={b.id} brand={b} />)}
      </div>
    </>
  );
}
