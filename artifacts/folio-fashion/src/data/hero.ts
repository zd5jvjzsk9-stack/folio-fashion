/**
 * Hero configuration. Swap files in /public/images to change art.
 * The hero fills the viewport, so `focus` decides which part survives the crop.
 */
export const hero = {
  desktop: { src: 'images/hero-fashion.webp', aspect: '1915 / 821', focus: '55% 50%' },
  mobile: { src: 'images/hero-fashion.webp', aspect: '1915 / 821', focus: '56% 50%' },
  /** Brand shop page the cover opens. */
  destination: '/designers/vire',
  alt: 'Viré: A full-length model in a black double-breasted hooded jacket and wide-leg trousers stands in a bright atelier doorway, with a windowed workroom on the left and a dark door on the right.',
};

export const asset = (src: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${src}`;
