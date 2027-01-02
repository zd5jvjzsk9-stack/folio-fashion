/**
 * Products shown on each brand's shop page (/designers/:id), keyed by brand id.
 * Everything here is a placeholder. To fill one in, set `name`, `price` (KRW),
 * the texts and `images` (paths relative to /public, the first is also used in
 * the grid). Missing images show empty frames, a missing price "Price TBC".
 */
export interface Product {
  id: string;
  name: string;
  price?: number;
  images?: string[];
  sizes: string[];
  details?: string;
  fit?: string;
  shipping?: string;
}

const placeholders = (count: number): Product[] =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return { id: n, name: `Product ${n}`, sizes: ['S', 'M', 'L'] };
  });

const products: Record<string, Product[]> = {
  'ossuary-atelier': placeholders(8),
  halde: placeholders(8),
  vire: placeholders(8),
  mauna: placeholders(8),
};

export const getProducts = (brandId: string): Product[] => products[brandId] ?? [];
export const getProduct = (brandId: string, productId: string) => getProducts(brandId).find((p) => p.id === productId);

const krw = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' });
export const formatPrice = (price?: number) => (price === undefined ? 'Price TBC' : krw.format(price));
