import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'ko' | 'en';
/** Text kept next to its data (products, image descriptions) rather than in the dictionary. */
export type Text = Record<Lang, string>;

const en = {
  skip: 'Skip to content',
  homeLink: 'FOLIO, home',
  language: 'Language',
  bagCount: (n: number) => `Bag, ${n} ${n === 1 ? 'item' : 'items'}`,
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  primaryNav: 'Primary',
  nav: { home: 'Home', shop: 'Shop', designers: 'Designers', bag: 'Bag', account: 'Account' },
  cover: 'Cover',
  homeHeading: 'FOLIO, a magazine and boutique for independent designers',
  homeTitle: 'Independent Fashion',
  homeDescription: 'An independent fashion magazine and boutique. Discover four fictional designers through original editorial art.',
  pageDescription: (name: string) => `${name}. FOLIO is an independent fashion editorial project. Checkout and accounts are not available yet.`,
  imageUnavailable: 'Image unavailable',
  comingSoon: 'Coming soon',
  soonNotes: {
    shop: 'The full shop index is not ready yet. Each brand has its own page; nothing can be purchased.',
    designers: 'The full designer index is being written.',
    account: 'Accounts do not exist yet. There is nothing to sign in to.',
  },
  backHome: 'Return to the cover',
  notFoundTitle: 'Page not found',
  notFound: 'Page not in this issue.',
  dragHint: 'Drag a piece to try it on',
  holdHint: 'Hold and drag to try on',
  priceTbc: 'Price TBC',
  photos: 'Product photos',
  photo: (name: string, n: number) => `${name}, photo ${n}`,
  size: 'Size',
  addToBag: 'Add to bag and try on',
  details: 'Details',
  fit: 'Size & fit',
  shipping: 'Shipping & returns',
  toBeAdded: 'To be added.',
  bag: 'Bag',
  viewBag: 'View bag',
  dropHere: 'Drop here to try on',
  release: 'Release to try on',
  dragOut: 'Drag a piece off to remove it',
  releaseRemove: 'Release to remove',
  removed: (name: string) => `${name} removed from your bag.`,
  closeBag: 'Close bag',
  added: (name: string, size: string) => `${name}, size ${size}, added to your bag and put on the mannequin.`,
  women: 'Women',
  mannequin: (size: string, available: boolean) => `Women's ${size}${available ? '' : ', coming later'}`,
  comingLater: 'Coming later',
  mannequinEmpty: 'Mannequin with nothing on',
  mannequinWearing: (items: string) => `Mannequin wearing ${items}`,
  wornItem: (name: string, size: string) => `${name}, size ${size}`,
  bagEmpty: 'Nothing here yet. Open a brand and drag a piece onto the mannequin.',
  seeBrands: 'See the brands',
  openProduct: (name: string) => `Open ${name}`,
  sizeOf: (name: string) => `Size of ${name}`,
  tryOn: 'Try on',
  takeOff: 'Take off',
  remove: 'Remove',
  removeProduct: (name: string) => `Remove ${name}`,
  total: 'Total',
  checkoutSoon: 'Checkout available soon',
  errorTitle: 'Something went wrong',
  errorNote: 'This part of the site hit an error. The rest is still running.',
  tryAgain: 'Try again',
};

const ko: typeof en = {
  skip: '본문으로 건너뛰기',
  homeLink: 'FOLIO 홈',
  language: '언어',
  bagCount: (n) => `장바구니, ${n}개`,
  openMenu: '메뉴 열기',
  closeMenu: '메뉴 닫기',
  primaryNav: '주요 메뉴',
  nav: { home: '홈', shop: '숍', designers: '디자이너', bag: '장바구니', account: '계정' },
  cover: '커버',
  homeHeading: 'FOLIO, 독립 디자이너를 위한 매거진이자 편집숍',
  homeTitle: '독립 패션 편집숍',
  homeDescription: '독립 패션 매거진이자 편집숍. 가상의 디자이너 네 팀을 오리지널 화보로 만나보세요.',
  pageDescription: (name) => `${name}. FOLIO는 독립 패션 에디토리얼 프로젝트입니다. 결제와 계정 기능은 아직 없습니다.`,
  imageUnavailable: '이미지를 불러올 수 없습니다',
  comingSoon: '준비 중',
  soonNotes: {
    shop: '전체 상품 페이지는 아직 준비 중입니다. 상품은 브랜드별 페이지에서 볼 수 있으며, 아직 구매할 수는 없습니다.',
    designers: '전체 디자이너 목록을 준비하고 있습니다.',
    account: '계정 기능은 아직 없습니다.',
  },
  backHome: '첫 화면으로 돌아가기',
  notFoundTitle: '페이지를 찾을 수 없음',
  notFound: '이번 호에 없는 페이지입니다.',
  dragHint: '옷을 끌어서 입혀보세요',
  holdHint: '길게 눌러 끌면 입혀볼 수 있어요',
  priceTbc: '가격 미정',
  photos: '상품 사진',
  photo: (name, n) => `${name}, 사진 ${n}`,
  size: '사이즈',
  addToBag: '장바구니에 담고 입혀보기',
  details: '상품 설명',
  fit: '사이즈 안내',
  shipping: '배송 및 반품',
  toBeAdded: '추후 추가될 예정입니다.',
  bag: '장바구니',
  viewBag: '장바구니 보기',
  dropHere: '여기에 놓으면 입혀집니다',
  release: '놓으면 입혀집니다',
  dragOut: '옷을 밖으로 끌면 삭제됩니다',
  releaseRemove: '놓으면 삭제됩니다',
  removed: (name) => `${name} 상품을 장바구니에서 삭제했습니다.`,
  closeBag: '장바구니 닫기',
  added: (name, size) => `${name}, ${size} 사이즈를 장바구니에 담고 마네킹에 입혔습니다.`,
  women: '여성',
  mannequin: (size, available) => `여성 ${size}${available ? '' : ', 추후 추가'}`,
  comingLater: '추후 추가',
  mannequinEmpty: '아무것도 입지 않은 마네킹',
  mannequinWearing: (items) => `마네킹이 입은 옷: ${items}`,
  wornItem: (name, size) => `${name} ${size} 사이즈`,
  bagEmpty: '아직 담은 상품이 없습니다. 브랜드에 들어가 옷을 마네킹 위로 끌어보세요.',
  seeBrands: '브랜드 보러 가기',
  openProduct: (name) => `${name} 상세 보기`,
  sizeOf: (name) => `${name} 사이즈`,
  tryOn: '입히기',
  takeOff: '벗기기',
  remove: '삭제',
  removeProduct: (name) => `${name} 삭제`,
  total: '합계',
  checkoutSoon: '결제 기능 준비 중',
  errorTitle: '문제가 발생했습니다',
  errorNote: '이 부분에서 오류가 났습니다. 나머지 기능은 정상적으로 작동합니다.',
  tryAgain: '다시 시도',
};

const dictionaries: Record<Lang, typeof en> = { ko, en };
const STORAGE_KEY = 'folio-lang';

/** The visitor's earlier choice, or else the browser's language. */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    // Storage can be unavailable.
  }
  return navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en';
}

interface I18n { lang: Lang; setLang: (lang: Lang) => void; t: typeof en; pick: (text: Text) => string }
const I18nContext = createContext<I18n | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(initialLang);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const value = useMemo<I18n>(() => ({
    lang,
    setLang: (next) => {
      setLangState(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // The choice then lasts until reload.
      }
    },
    t: dictionaries[lang],
    pick: (text) => text[lang],
  }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside LangProvider');
  return value;
}
