import type { Text } from '@/lib/i18n';

/**
 * Products shown on each brand's shop page (/designers/:id), keyed by brand id.
 * Everything here is a placeholder. To fill one in, set `name`, `price` (KRW),
 * the texts (Korean and English) and `images` (paths relative to /public, the first is also used in
 * the grid). Missing images show empty frames, a missing price "Price TBC" / "가격 미정".
 *
 * `type` decides where the garment sits on the mannequin. Until a product has a
 * `fittingImage`, the mannequin wears a drawing of that type in `color`.
 */
export type GarmentType = 'coat' | 'jacket' | 'shirt' | 'knit' | 'tank' | 'trousers' | 'skirt' | 'dress';
export type Slot = 'outer' | 'top' | 'bottom' | 'dress';

export const SLOT: Record<GarmentType, Slot> = {
  coat: 'outer', jacket: 'outer', shirt: 'top', knit: 'top', tank: 'top', trousers: 'bottom', skirt: 'bottom', dress: 'dress',
};

export interface Product {
  id: string;
  name: Text;
  type: GarmentType;
  color: string;
  price?: number;
  images?: string[];
  /** Transparent PNG or WebP on the mannequin's canvas (400 x 1000), garment already in position. */
  fittingImage?: string;
  sizes: string[];
  details?: Text;
  fit?: Text;
  shipping?: Text;
}

const PIECES: [GarmentType, string, string][] = [
  ['coat', 'Coat', '코트'], ['jacket', 'Jacket', '재킷'], ['shirt', 'Shirt', '셔츠'], ['knit', 'Knit', '니트'],
  ['trousers', 'Trousers', '팬츠'], ['skirt', 'Skirt', '스커트'], ['dress', 'Dress', '원피스'], ['tank', 'Tank top', '슬리브리스 톱'],
];

/** One placeholder per garment type; `colors` follows the order of PIECES. */
const placeholders = (colors: string[]): Product[] =>
  PIECES.map(([type, en, ko], i) => ({ id: String(i + 1).padStart(2, '0'), name: { en, ko }, type, color: colors[i], sizes: ['S', 'M', 'L'] }));

const products: Record<string, Product[]> = {
  'ossuary-atelier': placeholders(['#3f5468', '#587590', '#c3ced6', '#8097aa', '#2f3d4b', '#6b88a1', '#58758f', '#dde3e7']),
  halde: placeholders(['#a97b35', '#c49a52', '#eee3cb', '#d6b572', '#8a6a3a', '#c99b45', '#bd8c38', '#e6d3a8']),
  vire: placeholders(['#232326', '#2e2e33', '#e9e8e4', '#4a4a50', '#1f1f22', '#36363b', '#28282c', '#c9c8c4']),
  mauna: placeholders(['#5c2a20', '#7f3a2a', '#e2d2c6', '#8d3f2c', '#4a332c', '#9a5540', '#7a3324', '#c99a86']),
};

export const getProducts = (brandId: string): Product[] => products[brandId] ?? [];
export const getProduct = (brandId: string, productId: string) => getProducts(brandId).find((p) => p.id === productId);

const krw = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' });
/** `pending` is shown while a product has no price. */
export const formatPrice = (price: number | undefined, pending: string) => (price === undefined ? pending : krw.format(price));
