/**
 * Hero configuration. Swap files in /public/images to change art.
 * The hero fills the viewport, so `focus` decides which part survives the crop.
 */
export const hero = {
  desktop: { src: 'images/hero-fashion.webp', aspect: '1915 / 821', focus: '55% 50%' },
  mobile: { src: 'images/hero-fashion.webp', aspect: '1915 / 821', focus: '56% 50%' },
  /** Brand shop page the cover opens. */
  destination: '/designers/vire',
  alt: {
    en: 'Viré: A full-length model in a black double-breasted hooded jacket and wide-leg trousers stands in a bright atelier doorway, with a windowed workroom on the left and a dark door on the right.',
    ko: 'Viré: 검은 더블 브레스티드 후드 재킷과 와이드 팬츠를 입은 모델이 밝은 아틀리에 문가에 서 있다. 왼쪽에는 창이 난 작업실, 오른쪽에는 검은 문이 보인다.',
  },
};

export const asset = (src: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${src}`;
