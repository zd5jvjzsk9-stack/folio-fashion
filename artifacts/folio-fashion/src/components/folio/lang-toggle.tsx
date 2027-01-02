import { type Lang, useI18n } from '@/lib/i18n';

const LANGS: { lang: Lang; code: string; name: string }[] = [
  { lang: 'ko', code: 'KR', name: '한국어' },
  { lang: 'en', code: 'EN', name: 'English' },
];

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t.language} className={`lang-toggle ${className}`} data-testid="group-language">
      {LANGS.map((l) => (
        <button key={l.lang} type="button" lang={l.lang} aria-label={`${l.code}, ${l.name}`} aria-pressed={lang === l.lang} onClick={() => setLang(l.lang)} className="folio-focus" data-testid={`button-lang-${l.lang}`}>
          {l.code}
        </button>
      ))}
    </div>
  );
}
