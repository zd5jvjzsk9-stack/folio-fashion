import type { Text } from '@/lib/i18n';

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
  alt: Text;
  /** Route the image links to. Usually /designers/:id */
  destination: string;
  size: BrandSize;
  alignment: BrandAlignment;
  /** Vertical whitespace above the section */
  spacing: BrandSpacing;
  sortPosition: number;
  copy?: string;
  collection?: BrandCollection;
}

export const brands: Brand[] = [
  {
    id: 'ossuary-atelier',
    name: 'Ossuary Atelier',
    origin: 'Antwerp',
    desktopImage: { src: 'images/brand-ossuary.webp', aspect: '3 / 4', focus: '50% 40%' },
    mobileImage: { src: 'images/brand-ossuary.webp', aspect: '4 / 5', focus: '50% 35%' },
    alt: {
      en: 'A model in a pleated slate-blue garment folded like paper, standing alone in an empty concrete room lit by one window.',
      ko: '종이처럼 접힌 청회색 플리츠 의상을 입은 모델이 창 하나로 빛이 드는 빈 콘크리트 방에 홀로 서 있다.',
    },
    destination: '/designers/ossuary-atelier',
    size: 'medium',
    alignment: 'right',
    spacing: 'generous',
    sortPosition: 1,
    copy: 'Garments cut from a single sheet, folded until they hold a body.',
    collection: { title: 'Paper Weight', season: 'Autumn Winter 26' },
  },
  {
    id: 'halde',
    name: 'Halde',
    origin: 'Reykjavik',
    desktopImage: { src: 'images/brand-halde.webp', aspect: '16 / 9', focus: '50% 50%' },
    mobileImage: { src: 'images/brand-halde.webp', aspect: '1 / 1', focus: '50% 50%' },
    alt: {
      en: 'Seen from far above, a figure lies on a pale salt flat in a long trailing ochre silk dress.',
      ko: '멀리 위에서 내려다본 창백한 소금 사막에 긴 황토색 실크 드레스를 늘어뜨린 인물이 누워 있다.',
    },
    destination: '/designers/halde',
    size: 'full',
    alignment: 'center',
    spacing: 'vast',
    sortPosition: 2,
    copy: 'Raw silk, left in the sun until the colour gives up.',
    collection: { title: 'Salt Season', season: 'Resort 26' },
  },
  {
    id: 'vire',
    name: 'Viré',
    origin: 'Marseille',
    desktopImage: { src: 'images/brand-vire.webp', aspect: '1 / 1', focus: '50% 50%' },
    mobileImage: { src: 'images/brand-vire.webp', aspect: '1 / 1', focus: '50% 50%' },
    alt: {
      en: 'Close crop of a hand and sleeve in deconstructed black wool tailoring with white basting stitches left visible, against a chalky wall.',
      ko: '흰 시침질 땀이 그대로 드러난 해체주의 검정 울 재킷의 손과 소매를 분필빛 벽 앞에서 가까이 찍은 사진.',
    },
    destination: '/designers/vire',
    size: 'small',
    alignment: 'left',
    spacing: 'generous',
    sortPosition: 3,
  },
  {
    id: 'mauna',
    name: 'Mauna',
    origin: 'Tbilisi',
    desktopImage: { src: 'images/brand-mauna.webp', aspect: '2 / 3', focus: '50% 45%' },
    mobileImage: { src: 'images/brand-mauna.webp', aspect: '3 / 4', focus: '50% 45%' },
    alt: {
      en: 'A lone figure in an oversized red-brown knitted cocoon stands in a field of fog.',
      ko: '커다란 적갈색 니트를 고치처럼 두른 인물이 안개 낀 들판에 홀로 서 있다.',
    },
    destination: '/designers/mauna',
    size: 'large',
    alignment: 'center',
    spacing: 'vast',
    sortPosition: 4,
    copy: 'Hand-knit volumes, one maker per piece, eleven weeks each.',
    collection: { title: 'Fog Index', season: 'Autumn Winter 26' },
  },
];

export const sortedBrands = () => [...brands].sort((a, b) => a.sortPosition - b.sortPosition);
export const getBrand = (id: string) => brands.find((b) => b.id === id);
