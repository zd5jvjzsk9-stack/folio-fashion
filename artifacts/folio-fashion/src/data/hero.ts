/** Hero collage configuration. Swap files in /public/images to change art. */
export const hero = {
  desktop: { src: 'images/hero-fashion.webp', aspect: '1915 / 821' },
  mobile: { src: 'images/hero-fashion.webp', aspect: '1915 / 821' },
  alt: 'A full-length model in a black double-breasted hooded jacket and wide-leg trousers stands in a bright atelier doorway, with a windowed workroom on the left and a dark door on the right.',
  caption: 'Plate 01 — Workroom Study',
};

export const asset = (src: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${src}`;
