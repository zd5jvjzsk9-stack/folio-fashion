import { createContext, type PointerEvent as ReactPointerEvent, type ReactNode, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import type { Product } from '@/data/products';
import { useI18n } from '@/lib/i18n';
import { useBag } from '@/lib/bag';
import { GarmentThumb } from './garment';
import { Mannequin } from './mannequin';

const MOUSE_DISTANCE = 6;
const TOUCH_SLOP = 10;
const LONG_PRESS = 280;
const DOCK_STAYS = 4000;

interface Payload { brandId: string; product: Product; size: string }
interface Pending extends Payload { pointerId: number; x: number; y: number; timer?: number }
interface Drag {
  press: (e: ReactPointerEvent, payload: Payload) => void;
  /** Adds without dragging (buttons, keyboard) and shows the result on the mannequin. */
  addToBag: (payload: Payload) => void;
}

const DragContext = createContext<Drag | null>(null);

/**
 * Lets products be dragged onto the mannequin. Mouse drags start on movement;
 * touch drags start after a long press so that swipes still scroll the page.
 */
export function ProductDragProvider({ children }: { children: ReactNode }) {
  const bag = useBag();
  const { t, pick } = useI18n();
  const [location] = useLocation();
  const [dragged, setDragged] = useState<Payload | null>(null);
  const [added, setAdded] = useState<Payload | null>(null);
  const [over, setOver] = useState(false);
  const pending = useRef<Pending | null>(null);
  const active = useRef<Payload | null>(null);
  const point = useRef({ x: 0, y: 0 });
  const ghost = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLElement>(null);

  const addToBag = (p: Payload) => {
    bag.add(p.brandId, p.product.id, p.size);
    setAdded({ ...p });
  };
  const addRef = useRef(addToBag);
  addRef.current = addToBag;

  useEffect(() => { setAdded(null); }, [location]);
  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(null), DOCK_STAYS);
    return () => window.clearTimeout(t);
  }, [added]);

  useEffect(() => {
    const isOver = () => {
      const r = dock.current?.getBoundingClientRect();
      const { x, y } = point.current;
      return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    };
    const place = () => {
      if (ghost.current) ghost.current.style.transform = `translate(${point.current.x}px, ${point.current.y}px) translate(-50%, -50%)`;
    };
    const stop = () => {
      window.clearTimeout(pending.current?.timer);
      pending.current = null;
      active.current = null;
      setDragged(null);
      setOver(false);
    };
    const onMove = (e: PointerEvent) => {
      const p = pending.current;
      if (!p || e.pointerId !== p.pointerId) return;
      point.current = { x: e.clientX, y: e.clientY };
      if (!active.current) {
        const distance = Math.hypot(e.clientX - p.x, e.clientY - p.y);
        if (e.pointerType === 'mouse') {
          if (distance > MOUSE_DISTANCE) begin();
        } else if (distance > TOUCH_SLOP) stop();
        return;
      }
      place();
      setOver(isOver());
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pending.current?.pointerId) return;
      const payload = active.current;
      if (payload) {
        point.current = { x: e.clientX, y: e.clientY };
        if (isOver()) addRef.current(payload);
        // The release must not also open the product link it started on.
        const swallow = (c: MouseEvent) => { c.preventDefault(); c.stopPropagation(); };
        window.addEventListener('click', swallow, { capture: true, once: true });
        window.setTimeout(() => window.removeEventListener('click', swallow, true), 50);
      }
      stop();
    };
    const onCancel = (e: PointerEvent) => { if (e.pointerId === pending.current?.pointerId) stop(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && active.current) stop(); };
    const holdPage = (e: Event) => { if (active.current && e.cancelable) e.preventDefault(); };
    const noMenu = (e: Event) => { if (pending.current?.timer) e.preventDefault(); };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('keydown', onKey);
    window.addEventListener('blur', stop);
    window.addEventListener('contextmenu', noMenu);
    document.addEventListener('touchmove', holdPage, { passive: false });
    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', stop);
      window.removeEventListener('contextmenu', noMenu);
      document.removeEventListener('touchmove', holdPage);
    };
  }, []);

  function begin() {
    if (!pending.current) return;
    const { brandId, product, size } = pending.current;
    active.current = { brandId, product, size };
    window.getSelection()?.removeAllRanges();
    setAdded(null);
    setDragged(active.current);
  }

  const press = (e: ReactPointerEvent, payload: Payload) => {
    if (e.button !== 0 || !e.isPrimary) return;
    window.clearTimeout(pending.current?.timer);
    point.current = { x: e.clientX, y: e.clientY };
    pending.current = { ...payload, pointerId: e.pointerId, x: e.clientX, y: e.clientY };
    if (e.pointerType !== 'mouse') pending.current.timer = window.setTimeout(begin, LONG_PRESS);
  };

  const fns = useRef({ press, addToBag });
  fns.current = { press, addToBag };
  const api = useMemo<Drag>(() => ({
    press: (e, p) => fns.current.press(e, p),
    addToBag: (p) => fns.current.addToBag(p),
  }), []);

  // The bag page already shows the mannequin.
  const open = location !== '/bag' && (dragged || added);
  return (
    <DragContext.Provider value={api}>
      {children}
      <p className="sr-only" role="status">{added ? t.added(pick(added.product.name), added.size) : ''}</p>
      {open && (
        <aside ref={dock} aria-label={t.bag} className={`fitting-dock ${over ? 'is-over' : ''}`} data-testid="dock-bag">
          <Mannequin className="min-h-0 w-full flex-1" />
          {added
            ? <Link href="/bag" className="folio-ui folio-focus flex min-h-[48px] w-full items-center justify-center bg-foreground text-background" data-testid="link-view-bag">{t.viewBag}</Link>
            : <p className="folio-ui flex min-h-[48px] items-center text-center">{over ? t.release : t.dropHere}</p>}
        </aside>
      )}
      {dragged && (
        <div
          ref={ghost}
          className="fitting-ghost"
          style={{ transform: `translate(${point.current.x}px, ${point.current.y}px) translate(-50%, -50%)` }}
          data-testid="drag-ghost"
        >
          <GarmentThumb product={dragged.product} className="h-40" />
        </div>
      )}
    </DragContext.Provider>
  );
}

function useDrag() {
  const drag = useContext(DragContext);
  if (!drag) throw new Error('Product drag hooks must be used inside ProductDragProvider');
  return drag;
}

export const useAddToBag = () => useDrag().addToBag;

/** Props that make an element a drag handle for a product. */
export function useDragHandle() {
  const { press } = useDrag();
  return (brandId: string, product: Product, size = product.sizes[0]) => ({
    draggable: false,
    onDragStart: (e: { preventDefault: () => void }) => e.preventDefault(),
    onPointerDown: (e: ReactPointerEvent) => press(e, { brandId, product, size }),
  });
}
