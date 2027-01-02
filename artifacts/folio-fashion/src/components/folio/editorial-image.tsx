import { useState } from 'react';
import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { asset } from '@/data/hero';

interface Source { src: string; aspect: string; focus?: string }

interface Props {
  desktop: Source;
  mobile: Source;
  alt: string;
  href?: string;
  priority?: boolean;
  testId: string;
  className?: string;
}

/** Art-directed picture: separate mobile/desktop aspect and focus, error fallback. */
export function EditorialImage({ desktop, mobile, alt, href, priority, testId, className = '' }: Props) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const id = `ei-${testId}`;
  const style = `
    .${id}{aspect-ratio:${mobile.aspect}}
    .${id} img{object-position:${mobile.focus ?? '50% 50%'}}
    @media (min-width:768px){.${id}{aspect-ratio:${desktop.aspect}} .${id} img{object-position:${desktop.focus ?? '50% 50%'}}}
  `;
  const inner = failed ? (
    <span className="flex h-full w-full items-center justify-center p-6 text-center folio-ui text-muted-foreground" role="img" aria-label={alt}>
      {t.imageUnavailable}
    </span>
  ) : (
    <picture>
      <source media="(max-width: 767px)" srcSet={asset(mobile.src)} />
      <img
        src={asset(desktop.src)}
        alt={href ? '' : alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
      />
    </picture>
  );
  return (
    <>
      <style>{style}</style>
      {href ? (
        <Link href={href} aria-label={alt} className={`folio-frame ${id} ${className}`} data-testid={testId}>
          {inner}
        </Link>
      ) : (
        <div className={`folio-frame ${id} ${className}`} data-testid={testId}>{inner}</div>
      )}
    </>
  );
}
