import { useI18n } from '@/lib/i18n';
import type { Brand } from '@/data/brands';
import { EditorialImage } from './editorial-image';

const SPAN: Record<Brand['size'], Record<Brand['alignment'], string>> = {
  small: { left: 'md:col-start-2 md:col-span-4', center: 'md:col-start-5 md:col-span-4', right: 'md:col-start-8 md:col-span-4' },
  medium: { left: 'md:col-start-1 md:col-span-6', center: 'md:col-start-4 md:col-span-6', right: 'md:col-start-6 md:col-span-6' },
  large: { left: 'md:col-start-1 md:col-span-8', center: 'md:col-start-3 md:col-span-8', right: 'md:col-start-5 md:col-span-8' },
  full: { left: 'md:col-span-12', center: 'md:col-span-12', right: 'md:col-span-12' },
};
const MOBILE: Record<Brand['size'], string> = {
  small: 'col-span-9', medium: 'col-span-11', large: 'col-span-12', full: 'col-span-12',
};
const MOBILE_START: Record<Brand['alignment'], string> = { left: 'col-start-1', center: 'col-start-1', right: 'col-start-4' };
const SPACE: Record<Brand['spacing'], string> = {
  tight: 'pt-[var(--folio-space-4)]', normal: 'pt-[var(--folio-space-5)]', generous: 'pt-[var(--folio-space-6)]', vast: 'pt-[var(--folio-space-7)]',
};

export function BrandSection({ brand }: { brand: Brand }) {
  const { pick } = useI18n();
  const headingId = `brand-${brand.id}`;
  const span = SPAN[brand.size][brand.alignment];
  // Eleven columns starting at four would create implicit columns on phones.
  const mobileStart = brand.size === 'medium' && brand.alignment === 'right'
    ? 'col-start-2'
    : brand.size === 'small' || brand.size === 'medium' ? MOBILE_START[brand.alignment] : '';

  return (
    <section aria-labelledby={headingId} className={`folio-shell ${SPACE[brand.spacing]}`} data-testid={`section-brand-${brand.id}`}>
      <h2 id={headingId} className="sr-only">{brand.name}</h2>
      <div className="folio-grid">
        <div className={`${MOBILE[brand.size]} ${mobileStart} ${span}`}>
          <EditorialImage
            desktop={brand.desktopImage}
            mobile={brand.mobileImage}
            alt={`${brand.name}: ${pick(brand.alt)}`}
            href={brand.destination}
            testId={`img-brand-${brand.id}`}
          />
        </div>
      </div>
    </section>
  );
}
