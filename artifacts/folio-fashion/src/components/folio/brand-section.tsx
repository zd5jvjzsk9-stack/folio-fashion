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

export function BrandSection({ brand, index }: { brand: Brand; index: number }) {
  const headingId = `brand-${brand.id}`;
  const copyRight = brand.alignment === 'left' || (brand.alignment === 'center' && index % 2 === 0);
  const span = SPAN[brand.size][brand.alignment];
  // Eleven columns starting at four would create implicit columns on phones.
  const mobileStart = brand.size === 'medium' && brand.alignment === 'right'
    ? 'col-start-2'
    : brand.size === 'small' || brand.size === 'medium' ? MOBILE_START[brand.alignment] : '';
  const copyCol = brand.size === 'full' || brand.size === 'large'
    ? (copyRight ? 'md:col-start-9 md:col-span-4' : 'md:col-start-1 md:col-span-4')
    : brand.alignment === 'right' ? 'md:col-start-1 md:col-span-4 md:row-start-1 md:self-end' : 'md:col-start-8 md:col-span-4 md:row-start-1 md:self-end';
  const alignCopy = brand.alignment === 'left' && (brand.size === 'small' || brand.size === 'medium') ? 'md:col-start-7 md:col-span-4 md:row-start-1 md:self-end' : copyCol;

  return (
    <section aria-labelledby={headingId} className={`folio-shell ${SPACE[brand.spacing]}`} data-testid={`section-brand-${brand.id}`}>
      <div className="folio-grid gap-y-5">
        <div className={`${MOBILE[brand.size]} ${mobileStart} ${span} md:row-start-1`}>
          <EditorialImage
            desktop={brand.desktopImage}
            mobile={brand.mobileImage}
            alt={`${brand.name}: ${brand.alt}`}
            href={brand.destination}
            priority={index === 0}
            testId={`img-brand-${brand.id}`}
          />
        </div>
        <div className={`col-span-12 ${brand.size === 'small' || brand.size === 'medium' ? alignCopy : copyCol} ${brand.size === 'full' || brand.size === 'large' ? 'md:row-start-2' : ''} flex flex-col gap-3`}>
          <p className="folio-ui text-muted-foreground">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden="true"> / </span>
            <span>{brand.origin}</span>
          </p>
          <h2 id={headingId} className="folio-display text-[length:var(--folio-text-lg)]" data-testid={`text-brand-name-${brand.id}`}>{brand.name}</h2>
          {brand.collection && (
            <p className="folio-ui"><em className="not-italic">{brand.collection.title}</em> <span className="text-muted-foreground">&mdash; {brand.collection.season}</span></p>
          )}
          {brand.showCopy && brand.copy && (
            <p className="max-w-[34ch] font-[family-name:var(--folio-font-display)] text-[length:var(--folio-text-md)] italic leading-snug text-foreground/80">{brand.copy}</p>
          )}
        </div>
      </div>
    </section>
  );
}
