/**
 * FOLIO brand registry.
 * Edit, add or reorder brands here. UI components read this file only;
 * no component changes are needed to add a new editorial section.
 */

export type BrandSize = 'small' | 'medium' | 'large' | 'full';
export type BrandAlignment = 'left' | 'center' | 'right';
export type BrandSpacing = 'tight' | 'normal' | 'generous' | 'vast';

export interface BrandImage {
  /** Path relative to /public (no leading slash), resolved against BASE_URL. */
  src: string;
  /** CSS aspect-ratio, e.g. "3 / 4". */
  aspect: string;
  /** CSS object-position used to art-direct the crop. */
  focus?: string;
}

export interface BrandCollection {
  title: string;
  season: string;
}

export interface Brand {
  id: string;
  name: string;
  /** Short origin line, e.g. city */
  origin: string;
  desktopImage: BrandImage;
  mobileImage: BrandImage;
  alt: string;
  /** Route the image links to. Usually /designers/:id */
  destination: string;
  size: BrandSize;
  alignment: BrandAlignment;
  /** Vertical whitespace above the section */
  spacing: BrandSpacing;
  sortPosition: number;
  showCopy: boolean;
  copy?: string;
  collection?: BrandCollection;
}

export const brands: Brand[] = [
  {
    id: 'ossuary-atelier',
    name: 'Ossuary Atelier',
    origin: 'Antwerp',
    desktopImage: { src: 'images/brand-ossuary.webp', aspect: '1915 / 821', focus: '50% 50%' },
    mobileImage: { src: 'images/brand-ossuary.webp', aspect: '1915 / 821', focus: '50% 50%' },
    alt: 'A full-length model in a black double-breasted hooded jacket and wide-leg trousers, standing in a bright atelier doorway between a windowed studio and a dark door.',
    destination: '/designers/ossuary-atelier',
    size: 'medium',
    alignment: 'right',
    spacing: 'generous',
    sortPosition: 1,
    showCopy: true,
    copy: 'Garments cut from a single sheet, folded until they hold a body.',
    collection: { title: 'Paper Weight', season: 'Autumn Winter 26' },
  },
  {
    id: 'halde',
    name: 'Halde',
    origin: 'Reykjavik',
    desktopImage: { src: 'images/brand-halde.webp', aspect: '16 / 9', focus: '50% 50%' },
    mobileImage: { src: 'images/brand-halde.webp', aspect: '1 / 1', focus: '50% 50%' },
    alt: 'Seen from far above, a figure lies on a pale salt flat in a long trailing ochre silk dress.',
    destination: '/designers/halde',
    size: 'full',
    alignment: 'center',
    spacing: 'vast',
    sortPosition: 2,
    showCopy: true,
    copy: 'Raw silk, left in the sun until the colour gives up.',
    collection: { title: 'Salt Season', season: 'Resort 26' },
  },
  {
    id: 'vire',
    name: 'Viré',
    origin: 'Marseille',
    desktopImage: { src: 'images/brand-vire.webp', aspect: '1 / 1', focus: '50% 50%' },
    mobileImage: { src: 'images/brand-vire.webp', aspect: '1 / 1', focus: '50% 50%' },
    alt: 'Close crop of a hand and sleeve in deconstructed black wool tailoring with white basting stitches left visible, against a chalky wall.',
    destination: '/designers/vire',
    size: 'small',
    alignment: 'left',
    spacing: 'generous',
    sortPosition: 3,
    showCopy: false,
  },
  {
    id: 'mauna',
    name: 'Mauna',
    origin: 'Tbilisi',
    desktopImage: { src: 'images/brand-mauna.webp', aspect: '2 / 3', focus: '50% 45%' },
    mobileImage: { src: 'images/brand-mauna.webp', aspect: '3 / 4', focus: '50% 45%' },
    alt: 'A lone figure in an oversized red-brown knitted cocoon stands in a field of fog.',
    destination: '/designers/mauna',
    size: 'large',
    alignment: 'center',
    spacing: 'vast',
    sortPosition: 4,
    showCopy: true,
    copy: 'Hand-knit volumes, one maker per piece, eleven weeks each.',
    collection: { title: 'Fog Index', season: 'Autumn Winter 26' },
  },
];

export const sortedBrands = () => [...brands].sort((a, b) => a.sortPosition - b.sortPosition);
export const getBrand = (id: string) => brands.find((b) => b.id === id);
