import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct, type Product, SLOT } from '@/data/products';

export interface BagItem { brandId: string; productId: string; size: string; worn: boolean }
export interface BagEntry extends BagItem { key: string; product: Product }

interface Bag {
  entries: BagEntry[];
  /** Adds the product, or finds it if already there, and puts it on the mannequin. */
  add: (brandId: string, productId: string, size: string) => void;
  remove: (key: string) => void;
  setWorn: (key: string, worn: boolean) => void;
  setSize: (key: string, size: string) => void;
}

const STORAGE_KEY = 'folio-bag-v1';
const BagContext = createContext<Bag | null>(null);
const keyOf = (i: Pick<BagItem, 'brandId' | 'productId' | 'size'>) => `${i.brandId}/${i.productId}/${i.size}`;

function load(): BagItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((i) => i && getProduct(i.brandId, i.productId)?.sizes.includes(i.size))
      .map(({ brandId, productId, size, worn }) => ({ brandId, productId, size, worn: worn === true }));
  } catch {
    return [];
  }
}

function clashes(a: BagItem, b: BagItem) {
  const [x, y] = [a, b].map((i) => SLOT[getProduct(i.brandId, i.productId)!.type]);
  return x === y || (x === 'dress' && y !== 'outer') || (y === 'dress' && x !== 'outer');
}

/** Puts on the item with this key and takes off whatever it cannot be worn with. */
function wear(items: BagItem[], key: string) {
  const target = items.find((i) => keyOf(i) === key);
  if (!target) return items;
  return items.map((i) => (i === target ? { ...i, worn: true } : i.worn && clashes(i, target) ? { ...i, worn: false } : i));
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable; the bag then lasts until reload.
    }
  }, [items]);

  const bag = useMemo<Bag>(() => ({
    entries: items.map((i) => ({ ...i, key: keyOf(i), product: getProduct(i.brandId, i.productId)! })),
    add: (brandId, productId, size) => setItems((prev) => {
      const item = { brandId, productId, size, worn: false };
      const key = keyOf(item);
      return wear(prev.some((i) => keyOf(i) === key) ? prev : [...prev, item], key);
    }),
    remove: (key) => setItems((prev) => prev.filter((i) => keyOf(i) !== key)),
    setWorn: (key, worn) => setItems((prev) => (worn ? wear(prev, key) : prev.map((i) => (keyOf(i) === key ? { ...i, worn } : i)))),
    setSize: (key, size) => setItems((prev) => {
      const item = prev.find((i) => keyOf(i) === key);
      if (!item || item.size === size) return prev;
      const next = { ...item, size };
      // Changing to a size that is already in the bag merges the two.
      const rest = prev.filter((i) => keyOf(i) !== keyOf(next)).map((i) => (i === item ? next : i));
      return next.worn ? wear(rest, keyOf(next)) : rest;
    }),
  }), [items]);

  return <BagContext.Provider value={bag}>{children}</BagContext.Provider>;
}

export function useBag() {
  const bag = useContext(BagContext);
  if (!bag) throw new Error('useBag must be used inside BagProvider');
  return bag;
}
