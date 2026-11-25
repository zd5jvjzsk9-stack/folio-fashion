/** Hero collage configuration. Swap files in /public/images to change art. */
export const hero = {
  desktop: { src: 'images/hero-desktop.webp', aspect: '1 / 1' },
  mobile: { src: 'images/hero-mobile.webp', aspect: '1 / 1' },
  alt: 'Surreal fashion collage: a towering, cropped figure in a sculptural ivory coat while a procession of tiny identical figures in black suits walks across its hem.',
  caption: 'Plate 01 — Scale Study',
};

export const asset = (src: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${src}`;
