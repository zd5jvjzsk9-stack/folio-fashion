/**
 * Products shown on each brand's shop page (/designers/:id), keyed by brand id.
 * Everything here is a placeholder. To fill one in, set `name`, `price` (KRW)
 * and `image` (path relative to /public); a product without an image shows an
 * empty frame, and one without a price shows "Price TBC".
 */
export interface Product {
  id: string;
  name: string;
  price?: number;
  image?: string;
}

const placeholders = (count: number): Product[] =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return { id: n, name: `Product ${n}` };
  });

const products: Record<string, Product[]> = {
  'ossuary-atelier': placeholders(8),
  halde: placeholders(8),
  vire: placeholders(8),
  mauna: placeholders(8),
};

export const getProducts = (brandId: string): Product[] => products[brandId] ?? [];

const krw = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' });
export const formatPrice = (price?: number) => (price === undefined ? 'Price TBC' : krw.format(price));
